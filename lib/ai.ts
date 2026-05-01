import { AiProposal, CalendarBlock, Expense, Itinerary, Task } from "./types";

const dayMs = 24 * 60 * 60 * 1000;

export function scoreTask(task: Task, today = new Date("2026-05-01")) {
  const dueDays = Math.ceil((new Date(task.due).getTime() - today.getTime()) / dayMs);
  const importance = task.importance === "high" ? 3 : task.importance === "medium" ? 2 : 1;
  const urgency = dueDays <= 1 ? 4 : dueDays <= 3 ? 3 : dueDays <= 7 ? 2 : 1;
  return importance * 10 + urgency * 4 - Math.max(dueDays, 0);
}

export function pauschQuadrant(task: Task) {
  const soon = Math.ceil((new Date(task.due).getTime() - new Date("2026-05-01").getTime()) / dayMs) <= 3;
  if (task.importance === "high" && soon) return "Important and due soon";
  if (task.importance === "high") return "Important, not immediate";
  if (soon) return "Due soon, lower importance";
  return "Backlog";
}

export function createScheduleProposals(tasks: Task[]): AiProposal[] {
  const slots = ["09:30", "11:00", "14:30", "16:00"];
  return [...tasks]
    .filter((task) => task.status !== "done")
    .sort((a, b) => scoreTask(b) - scoreTask(a))
    .slice(0, 4)
    .map((task, index) => {
      const block: CalendarBlock = {
        id: `ai-cal-${task.id}`,
        taskId: task.id,
        title: task.title,
        date: index < 2 ? "2026-05-01" : "2026-05-02",
        time: slots[index],
        duration: task.duration,
        type: task.source === "whatsapp" || task.source === "x" ? "social" : "focus"
      };
      return {
        id: `p-${task.id}`,
        title: `Schedule: ${task.title}`,
        reason: `${pauschQuadrant(task)} by the Randy Pausch urgency/importance rule.`,
        action: "schedule",
        payload: block,
        createdAt: new Date().toISOString()
      };
    });
}

export function createExpenseInsight(expenses: Expense[]): AiProposal {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const travel = expenses.filter((expense) => expense.category === "travel").reduce((sum, expense) => sum + expense.amount, 0);
  return {
    id: "p-expense-month",
    title: "Create monthly expense review",
    reason: `Current tracked spend is Rs ${total.toLocaleString("en-IN")}; travel is Rs ${travel.toLocaleString("en-IN")}. Add a 20 minute review before month-end.`,
    action: "expense",
    payload: {
      id: "ai-exp-review",
      title: "Review monthly expenses",
      date: "2026-05-30",
      time: "18:00",
      duration: 20,
      type: "expense"
    } as CalendarBlock,
    createdAt: new Date().toISOString()
  };
}

export function buildItinerary(destination: string, budget: number): Itinerary {
  const encoded = encodeURIComponent(destination);
  return {
    id: `i-${Date.now()}`,
    destination,
    startDate: "2026-06-12",
    endDate: "2026-06-16",
    budget,
    plan: [
      `Day 1: Arrive in ${destination}, check in, low-effort local food walk`,
      "Day 2: Main attraction block in the morning, rest buffer in the afternoon",
      "Day 3: Outdoor or culture day, keep evening free for changes",
      "Day 4: Shopping, packing, transit buffer"
    ],
    bookingLinks: {
      hotels: `https://www.google.com/travel/hotels/${encoded}`,
      transit: `https://www.google.com/travel/flights?q=${encoded}`
    }
  };
}
