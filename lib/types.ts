export type Importance = "high" | "medium" | "low";

export type Task = {
  id: string;
  title: string;
  due: string;
  duration: number;
  importance: Importance;
  source: "manual" | "google" | "whatsapp" | "x";
  status: "open" | "scheduled" | "done";
};

export type CalendarBlock = {
  id: string;
  taskId?: string;
  title: string;
  date: string;
  time: string;
  duration: number;
  type: "focus" | "admin" | "travel" | "expense" | "social";
};

export type AiProposal = {
  id: string;
  title: string;
  reason: string;
  action: "schedule" | "reschedule" | "expense" | "itinerary";
  payload: CalendarBlock | Expense | Itinerary;
  createdAt: string;
};

export type BucketItem = {
  id: string;
  title: string;
  targetDate: string;
  category: "travel" | "learning" | "family" | "health" | "career";
  saved: number;
  target: number;
};

export type Expense = {
  id: string;
  label: string;
  amount: number;
  category: "food" | "travel" | "home" | "health" | "work" | "fun";
  paidBy: string;
  date: string;
};

export type Itinerary = {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  plan: string[];
  bookingLinks: {
    hotels: string;
    transit: string;
  };
};

export type Integration = {
  id: "google" | "whatsapp" | "x";
  name: string;
  status: "ready" | "needs_credentials" | "connected";
  description: string;
  scopes: string[];
};
