import { bucket, calendar, expenses, itineraries, proposals, tasks } from "./seed";
import { AiProposal, BucketItem, CalendarBlock, Expense, Itinerary, Task } from "./types";

export type AppState = {
  authedEmail: string | null;
  tasks: Task[];
  calendar: CalendarBlock[];
  proposals: AiProposal[];
  expenses: Expense[];
  bucket: BucketItem[];
  itineraries: Itinerary[];
};

export const initialState: AppState = {
  authedEmail: null,
  tasks,
  calendar,
  proposals,
  expenses,
  bucket,
  itineraries
};

const key = "pausch-ai-lifeos-state";

export function loadState(): AppState {
  if (typeof window === "undefined") return initialState;
  const stored = window.localStorage.getItem(key);
  return stored ? JSON.parse(stored) : initialState;
}

export function saveState(state: AppState) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(state));
  }
}
