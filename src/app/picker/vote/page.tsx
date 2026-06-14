"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { VoteValue } from "@/lib/types";
import {
  getSession,
  addPersonVotes,
  clearSession,
} from "@/lib/vote-engine";

export default function VotePage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [votes, setVotes] = useState<Record<string, VoteValue>>({});
  const [personCount, setPersonCount] = useState(0);
  const [foods, setFoods] = useState<
    { id: string; name: string; category: string }[]
  >([]);
  const [sessionReady, setSessionReady] = useState(false);
  const [noSession, setNoSession] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session || session.foods.length === 0) {
      setNoSession(true);
      return;
    }
    setPersonCount(session.personCount);
    setFoods(session.foods);
    setSessionReady(true);
  }, []);

  const allVoted = Object.keys(votes).length === foods.length;

  const handleVote = useCallback(
    (foodId: string, value: VoteValue) => {
      setVotes((prev) => ({ ...prev, [foodId]: value }));
    },
    [],
  );

  const handleNext = () => {
    addPersonVotes(currentIndex, votes);
    setVotes({});
    if (currentIndex + 1 >= personCount) {
      router.push("/picker/result");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleCancel = () => {
    clearSession();
    router.push("/picker");
  };

  if (noSession) {
    return (
      <div className="mt-12 text-center">
        <p className="text-lg text-muted">No active voting session.</p>
        <button
          onClick={() => router.push("/picker")}
          className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Start a Pick
        </button>
      </div>
    );
  }

  if (!sessionReady) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        Loading...
      </div>
    );
  }

  return (
    <div>
      {/* Progress header */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            Person {currentIndex + 1} of {personCount}
          </span>
          <span>
            {Object.keys(votes).length}/{foods.length} voted
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{
              width: `${(currentIndex / personCount) * 100}%`,
            }}
          />
        </div>
        <p className="mt-3 text-center text-lg font-semibold">
          {currentIndex === 0
            ? "First person — you start!"
            : `Pass the phone to person ${currentIndex + 1}`}
        </p>
      </div>

      {/* Food list */}
      <div className="flex flex-col gap-3">
        {foods.map((food) => {
          const selected = votes[food.id] ?? null;
          return (
            <div
              key={food.id}
              className="rounded-2xl border border-card-border bg-card p-4 shadow-sm"
            >
              <div className="mb-3">
                <h3 className="font-semibold">{food.name}</h3>
                <span className="text-xs text-muted">{food.category}</span>
              </div>
              <div className="flex gap-2">
                {(
                  [
                    { value: "yes" as VoteValue, label: "Yes", emoji: "👍", color: "bg-yes" },
                    { value: "maybe" as VoteValue, label: "Maybe", emoji: "🤷", color: "bg-maybe" },
                    { value: "no" as VoteValue, label: "No", emoji: "👎", color: "bg-no" },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.value}
                    onClick={() => handleVote(food.id, btn.value)}
                    className={`flex-1 rounded-xl py-2.5 text-center text-sm font-semibold transition-all active:scale-[0.95] ${
                      selected === btn.value
                        ? `${btn.color} text-white shadow-sm`
                        : "bg-gray-100 text-muted hover:bg-gray-200"
                    }`}
                  >
                    {btn.emoji} {btn.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={handleCancel}
          className="flex-1 rounded-xl border border-card-border bg-card px-5 py-3 text-sm font-semibold text-muted transition-colors hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          onClick={handleNext}
          disabled={!allVoted}
          className="flex-1 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-50"
        >
          {currentIndex + 1 >= personCount
            ? "See Results →"
            : "Next Person →"}
        </button>
      </div>
    </div>
  );
}
