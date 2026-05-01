import {
  Banknote,
  CalendarDays,
  Check,
  Clock3,
  ExternalLink,
  ListTodo,
  LockKeyhole,
  Mail,
  Map,
  MessageCircle,
  Plane,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { buildItinerary, createExpenseInsight, createScheduleProposals, pauschQuadrant, scoreTask } from "../lib/ai";
import { integrations } from "../lib/seed";
import { AppState, initialState, loadState, saveState } from "../lib/storage";
import { AiProposal, CalendarBlock, Expense, Itinerary, Task } from "../lib/types";

const otpCode = "246810";

function money(value: number) {
  return `Rs ${value.toLocaleString("en-IN")}`;
}

function todayLabel(date: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" }).format(new Date(date));
}

export default function Home() {
  const [state, setState] = useState<AppState>(initialState);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [sentOtp, setSentOtp] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [tripDestination, setTripDestination] = useState("Kerala");
  const [tripBudget, setTripBudget] = useState(45000);
  const [expenseLabel, setExpenseLabel] = useState("");
  const [expenseAmount, setExpenseAmount] = useState(0);

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const sortedTasks = useMemo(() => [...state.tasks].sort((a, b) => scoreTask(b) - scoreTask(a)), [state.tasks]);
  const monthlySpend = useMemo(() => state.expenses.reduce((sum, expense) => sum + expense.amount, 0), [state.expenses]);
  const scheduledMinutes = useMemo(() => state.calendar.reduce((sum, block) => sum + block.duration, 0), [state.calendar]);

  function sendOtp() {
    if (!email.includes("@")) return;
    setSentOtp(true);
  }

  function verifyOtp() {
    if (otp === otpCode) {
      setState((current) => ({ ...current, authedEmail: email }));
    }
  }

  function addTask() {
    if (!taskTitle.trim()) return;
    const task: Task = {
      id: `t-${Date.now()}`,
      title: taskTitle.trim(),
      due: "2026-05-03",
      duration: 45,
      importance: "high",
      source: "manual",
      status: "open"
    };
    setState((current) => ({ ...current, tasks: [task, ...current.tasks] }));
    setTaskTitle("");
  }

  function generateAiPlan() {
    setState((current) => {
      const proposals = [...createScheduleProposals(current.tasks), createExpenseInsight(current.expenses)];
      const unique = proposals.filter((proposal) => !current.proposals.some((item) => item.id === proposal.id));
      return { ...current, proposals: [...unique, ...current.proposals] };
    });
  }

  function approveProposal(proposal: AiProposal) {
    setState((current) => {
      const next = { ...current, proposals: current.proposals.filter((item) => item.id !== proposal.id) };
      if (proposal.action === "schedule" || proposal.action === "expense") {
        const block = proposal.payload as CalendarBlock;
        next.calendar = [...current.calendar.filter((item) => item.id !== block.id), block].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
        next.tasks = current.tasks.map((task) => (task.id === block.taskId ? { ...task, status: "scheduled" } : task));
      }
      if (proposal.action === "itinerary") {
        next.itineraries = [proposal.payload as Itinerary, ...current.itineraries];
      }
      return next;
    });
  }

  function rejectProposal(proposalId: string) {
    setState((current) => ({ ...current, proposals: current.proposals.filter((proposal) => proposal.id !== proposalId) }));
  }

  function createTripProposal() {
    const itinerary = buildItinerary(tripDestination, tripBudget);
    const proposal: AiProposal = {
      id: `p-trip-${Date.now()}`,
      title: `Create ${tripDestination} itinerary`,
      reason: "AI found a practical plan with hotel and transit search links. Review before saving.",
      action: "itinerary",
      payload: itinerary,
      createdAt: new Date().toISOString()
    };
    setState((current) => ({ ...current, proposals: [proposal, ...current.proposals] }));
  }

  function addExpense() {
    if (!expenseLabel.trim() || expenseAmount <= 0) return;
    const expense: Expense = {
      id: `e-${Date.now()}`,
      label: expenseLabel.trim(),
      amount: expenseAmount,
      category: "fun",
      paidBy: "Me",
      date: "2026-05-01"
    };
    setState((current) => ({ ...current, expenses: [expense, ...current.expenses] }));
    setExpenseLabel("");
    setExpenseAmount(0);
  }

  if (!state.authedEmail) {
    return (
      <main className="auth-shell">
        <section className="auth-panel">
          <div className="brand-mark">
            <Sparkles size={26} />
          </div>
          <h1>Pausch AI LifeOS</h1>
          <p>Secure email OTP access for an approval-first AI planner across tasks, calendar, travel, and spending.</p>
          <label>
            Email
            <div className="input-row">
              <Mail size={18} />
              <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" type="email" />
            </div>
          </label>
          {sentOtp && (
            <label>
              OTP
              <div className="input-row">
                <LockKeyhole size={18} />
                <input value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="Use 246810 in demo mode" />
              </div>
            </label>
          )}
          <button className="primary" onClick={sentOtp ? verifyOtp : sendOtp}>
            {sentOtp ? <ShieldCheck size={18} /> : <Send size={18} />}
            {sentOtp ? "Verify OTP" : "Send OTP"}
          </button>
          <small>Production email delivery is wired through env vars in `.env.example`; demo mode shows the OTP for review.</small>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Friday, 01 May 2026</p>
          <h1>Today’s command center</h1>
        </div>
        <button className="icon-button" onClick={generateAiPlan} aria-label="Generate AI plan">
          <Sparkles size={21} />
        </button>
      </header>

      <section className="metrics">
        <Metric icon={<ListTodo />} label="Open tasks" value={state.tasks.filter((task) => task.status !== "done").length.toString()} />
        <Metric icon={<Clock3 />} label="Scheduled" value={`${Math.round(scheduledMinutes / 60)}h`} />
        <Metric icon={<Wallet />} label="May spend" value={money(monthlySpend)} />
      </section>

      <section className="panel ai-panel">
        <div className="section-title">
          <div>
            <p className="eyebrow">Review required</p>
            <h2>AI proposals</h2>
          </div>
          <button onClick={generateAiPlan} className="soft-button">
            <Sparkles size={17} />
            Plan
          </button>
        </div>
        <div className="proposal-list">
          {state.proposals.length === 0 && <p className="muted">No pending AI changes. Generate a plan when you want recommendations.</p>}
          {state.proposals.map((proposal) => (
            <article className="proposal" key={proposal.id}>
              <div>
                <strong>{proposal.title}</strong>
                <p>{proposal.reason}</p>
              </div>
              <div className="proposal-actions">
                <button aria-label="Approve proposal" onClick={() => approveProposal(proposal)}>
                  <Check size={17} />
                </button>
                <button aria-label="Reject proposal" onClick={() => rejectProposal(proposal.id)}>
                  <X size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid-two">
        <section className="panel">
          <div className="section-title">
            <div>
              <p className="eyebrow">Randy Pausch matrix</p>
              <h2>Priority todo</h2>
            </div>
          </div>
          <div className="input-line">
            <input value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="Add important task" />
            <button onClick={addTask} aria-label="Add task">
              <Plus size={18} />
            </button>
          </div>
          <div className="task-list">
            {sortedTasks.map((task) => (
              <article className="task-card" key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <p>{pauschQuadrant(task)}</p>
                </div>
                <span className={`pill ${task.importance}`}>{todayLabel(task.due)}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="section-title">
            <div>
              <p className="eyebrow">Calendar</p>
              <h2>Daily scheduler</h2>
            </div>
            <CalendarDays size={22} />
          </div>
          <div className="timeline">
            {state.calendar.map((block) => (
              <article className="timeline-row" key={block.id}>
                <time>{block.time}</time>
                <div>
                  <strong>{block.title}</strong>
                  <p>{block.duration} min · {block.type}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="panel integrations">
        <div className="section-title">
          <div>
            <p className="eyebrow">Connected surfaces</p>
            <h2>Google, WhatsApp, X</h2>
          </div>
          <MessageCircle size={22} />
        </div>
        {integrations.map((integration) => (
          <article className="integration-card" key={integration.id}>
            <div>
              <strong>{integration.name}</strong>
              <p>{integration.description}</p>
              <span>{integration.scopes.join(" · ")}</span>
            </div>
            <button className="soft-button">
              <ShieldCheck size={17} />
              Review setup
            </button>
          </article>
        ))}
      </section>

      <section className="grid-two">
        <section className="panel">
          <div className="section-title">
            <div>
              <p className="eyebrow">Trips</p>
              <h2>Itinerary builder</h2>
            </div>
            <Plane size={22} />
          </div>
          <div className="trip-form">
            <input value={tripDestination} onChange={(event) => setTripDestination(event.target.value)} />
            <input value={tripBudget} onChange={(event) => setTripBudget(Number(event.target.value))} type="number" />
            <button className="primary" onClick={createTripProposal}>
              <Map size={17} />
              Draft itinerary
            </button>
          </div>
          {state.itineraries.map((trip) => (
            <article className="trip-card" key={trip.id}>
              <strong>{trip.destination}</strong>
              <p>{trip.startDate} to {trip.endDate} · {money(trip.budget)}</p>
              <div className="link-row">
                <a href={trip.bookingLinks.hotels} target="_blank" rel="noreferrer">Hotels <ExternalLink size={14} /></a>
                <a href={trip.bookingLinks.transit} target="_blank" rel="noreferrer">Transit <ExternalLink size={14} /></a>
              </div>
            </article>
          ))}
        </section>

        <section className="panel">
          <div className="section-title">
            <div>
              <p className="eyebrow">Money</p>
              <h2>Expenses and split</h2>
            </div>
            <Banknote size={22} />
          </div>
          <div className="input-line">
            <input value={expenseLabel} onChange={(event) => setExpenseLabel(event.target.value)} placeholder="Expense" />
            <input value={expenseAmount || ""} onChange={(event) => setExpenseAmount(Number(event.target.value))} type="number" placeholder="Rs" />
            <button onClick={addExpense} aria-label="Add expense">
              <Plus size={18} />
            </button>
          </div>
          <div className="expense-list">
            {state.expenses.map((expense) => (
              <article key={expense.id}>
                <span>{expense.label}</span>
                <strong>{money(expense.amount)}</strong>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="panel bucket-panel">
        <div className="section-title">
          <div>
            <p className="eyebrow">Life goals</p>
            <h2>Bucket list</h2>
          </div>
          <Target size={22} />
        </div>
        <div className="bucket-grid">
          {state.bucket.map((item) => (
            <article className="bucket-card" key={item.id}>
              <strong>{item.title}</strong>
              <p>{item.category} · by {todayLabel(item.targetDate)}</p>
              <div className="progress">
                <span style={{ width: `${Math.min(100, (item.saved / item.target) * 100)}%` }} />
              </div>
              <small>{money(item.saved)} saved of {money(item.target)}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="metric-card">
      <span>{icon}</span>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
