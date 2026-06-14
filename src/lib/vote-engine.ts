import type {
  VoteSession,
  PersonVotes,
  VoteValue,
  Food,
  FoodCategory,
  ScoreEntry,
  HistoryEntry,
} from "./types";
import { VOTE_SCORES } from "./types";
import { generateId } from "./utils";
import { addHistory } from "./storage";

/* ───── In-memory session store ───── */

let _session: VoteSession | null = null;

export function createSession(personCount: number, foods: Food[]): void {
  _session = {
    personCount,
    foods,
    personVotes: [],
  };
}

export function getSession(): VoteSession | null {
  return _session;
}

export function addPersonVotes(
  personIndex: number,
  votes: Record<string, VoteValue>,
): void {
  if (!_session) return;
  const idx = _session.personVotes.findIndex(
    (pv) => pv.personIndex === personIndex,
  );
  const entry: PersonVotes = { personIndex, votes };
  if (idx >= 0) {
    _session.personVotes[idx] = entry;
  } else {
    _session.personVotes.push(entry);
  }
}

export function clearSession(): void {
  _session = null;
}

/* ───── Results ───── */

export interface ResultData {
  winnerName: string;
  winnerCategory: FoodCategory;
  scores: ScoreEntry[];
  tied: boolean;
}

export function calculateResults(): ResultData | null {
  const session = _session;
  if (!session || session.personVotes.length === 0) return null;

  const totals: Record<string, number> = {};
  const foodMap: Record<string, Food> = {};

  for (const food of session.foods) {
    totals[food.id] = 0;
    foodMap[food.id] = food;
  }

  for (const pv of session.personVotes) {
    for (const [foodId, vote] of Object.entries(pv.votes)) {
      if (totals[foodId] !== undefined) {
        totals[foodId] += VOTE_SCORES[vote];
      }
    }
  }

  const maxScore = Math.max(...Object.values(totals));
  const tied: string[] = Object.entries(totals)
    .filter(([, score]) => score === maxScore)
    .map(([id]) => id);

  // Random pick among tied
  const winnerId = tied[Math.floor(Math.random() * tied.length)];
  const winner = foodMap[winnerId];

  const scores: ScoreEntry[] = Object.entries(totals)
    .map(([foodId, score]) => ({
      foodName: foodMap[foodId]?.name ?? "Unknown",
      foodCategory: foodMap[foodId]?.category ?? ("Other" as FoodCategory),
      score,
    }))
    .sort((a, b) => b.score - a.score);

  return {
    winnerName: winner?.name ?? "Unknown",
    winnerCategory: winner?.category ?? ("Other" as FoodCategory),
    scores,
    tied: tied.length > 1,
  };
}

export function saveResultToHistory(
  result: ResultData,
  personCount: number,
): void {
  const entry: HistoryEntry = {
    id: generateId(),
    winnerName: result.winnerName,
    winnerCategory: result.winnerCategory,
    date: Date.now(),
    personCount,
    scores: result.scores,
  };
  addHistory(entry);
}
