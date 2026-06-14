export type FoodCategory =
  | "Fast Food"
  | "Homemade"
  | "Healthy"
  | "Snacks"
  | "Dessert"
  | "Other";

export const FOOD_CATEGORIES: FoodCategory[] = [
  "Fast Food",
  "Homemade",
  "Healthy",
  "Snacks",
  "Dessert",
  "Other",
];

export interface Food {
  id: string;
  name: string;
  category: FoodCategory;
  note: string;
  active: boolean;
  createdAt: number;
  updatedAt: number;
}

export type VoteValue = "yes" | "maybe" | "no";

export const VOTE_SCORES: Record<VoteValue, number> = {
  yes: 2,
  maybe: 1,
  no: 0,
};

export interface PersonVotes {
  personIndex: number;
  votes: Record<string, VoteValue>; // foodId -> vote
}

export interface VoteSession {
  personCount: number;
  foods: Food[];
  personVotes: PersonVotes[];
}

export interface ScoreEntry {
  foodName: string;
  foodCategory: FoodCategory;
  score: number;
}

export interface HistoryEntry {
  id: string;
  winnerName: string;
  winnerCategory: FoodCategory;
  date: number;
  personCount: number;
  scores: ScoreEntry[];
}
