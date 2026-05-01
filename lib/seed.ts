import { AiProposal, BucketItem, CalendarBlock, Expense, Integration, Itinerary, Task } from "./types";

export const integrations: Integration[] = [
  {
    id: "google",
    name: "Google",
    status: "needs_credentials",
    description: "Calendar and Gmail sync via OAuth when Google credentials are configured.",
    scopes: ["Calendar read/write", "Gmail read labels", "User approval before writes"]
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    status: "needs_credentials",
    description: "WhatsApp Business Cloud API hooks for reminders and shared itinerary messages.",
    scopes: ["Business messaging", "Template sends", "No personal inbox scraping"]
  },
  {
    id: "x",
    name: "X",
    status: "needs_credentials",
    description: "X API hooks for saved links, DMs, and post reminders when an approved app is connected.",
    scopes: ["Read saved items", "Draft reminders", "No auto-post without approval"]
  }
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Send product roadmap review",
    due: "2026-05-02",
    duration: 60,
    importance: "high",
    source: "google",
    status: "open"
  },
  {
    id: "t2",
    title: "Book Goa stay options for family trip",
    due: "2026-05-04",
    duration: 45,
    importance: "high",
    source: "whatsapp",
    status: "open"
  },
  {
    id: "t3",
    title: "Summarize saved AI posts from X",
    due: "2026-05-08",
    duration: 30,
    importance: "medium",
    source: "x",
    status: "open"
  },
  {
    id: "t4",
    title: "Renew health insurance documents",
    due: "2026-05-10",
    duration: 50,
    importance: "medium",
    source: "manual",
    status: "scheduled"
  }
];

export const calendar: CalendarBlock[] = [
  {
    id: "c1",
    taskId: "t4",
    title: "Renew health insurance documents",
    date: "2026-05-01",
    time: "17:00",
    duration: 50,
    type: "admin"
  },
  {
    id: "c2",
    title: "Daily review and inbox triage",
    date: "2026-05-01",
    time: "20:30",
    duration: 25,
    type: "focus"
  }
];

export const expenses: Expense[] = [
  { id: "e1", label: "Metro card recharge", amount: 700, category: "travel", paidBy: "Me", date: "2026-05-01" },
  { id: "e2", label: "Team lunch", amount: 1420, category: "food", paidBy: "Me", date: "2026-04-29" },
  { id: "e3", label: "Cloud storage", amount: 199, category: "work", paidBy: "Me", date: "2026-04-27" }
];

export const bucket: BucketItem[] = [
  { id: "b1", title: "Japan spring trip", targetDate: "2027-04-01", category: "travel", saved: 35000, target: 180000 },
  { id: "b2", title: "Run a half marathon", targetDate: "2026-11-15", category: "health", saved: 0, target: 8000 },
  { id: "b3", title: "Build a public AI product", targetDate: "2026-09-30", category: "career", saved: 0, target: 25000 }
];

export const itineraries: Itinerary[] = [
  {
    id: "i1",
    destination: "Goa",
    startDate: "2026-05-24",
    endDate: "2026-05-28",
    budget: 65000,
    plan: ["North Goa stay shortlist", "Dudhsagar day trip", "South Goa beach day", "Local food walk"],
    bookingLinks: {
      hotels: "https://www.google.com/travel/hotels/Goa",
      transit: "https://www.google.com/travel/flights"
    }
  }
];

export const proposals: AiProposal[] = [];
