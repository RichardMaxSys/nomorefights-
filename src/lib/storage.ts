import type { Food, HistoryEntry } from "./types";

const FOODS_KEY = "nomorefights_foods";
const HISTORY_KEY = "nomorefights_history";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* localStorage full or unavailable */
  }
}

/* ───── Foods ───── */

export function getFoods(): Food[] {
  return read<Food[]>(FOODS_KEY, []);
}

export function saveFood(food: Food): void {
  const foods = getFoods();
  foods.push(food);
  write(FOODS_KEY, foods);
}

export function updateFood(updated: Food): void {
  const foods = getFoods().map((f) => (f.id === updated.id ? updated : f));
  write(FOODS_KEY, foods);
}

export function deleteFood(id: string): void {
  const foods = getFoods().filter((f) => f.id !== id);
  write(FOODS_KEY, foods);
}

export function getActiveFoods(): Food[] {
  return getFoods().filter((f) => f.active);
}

/* ───── History ───── */

export function getHistory(): HistoryEntry[] {
  return read<HistoryEntry[]>(HISTORY_KEY, []);
}

export function addHistory(entry: HistoryEntry): void {
  const history = getHistory();
  history.unshift(entry);
  write(HISTORY_KEY, history);
}

export function clearHistory(): void {
  write(HISTORY_KEY, []);
}
