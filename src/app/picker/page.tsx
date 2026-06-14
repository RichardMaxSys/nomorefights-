"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getActiveFoods, getFoods } from "@/lib/storage";
import { createSession } from "@/lib/vote-engine";

export default function PickerPage() {
  const router = useRouter();
  const [activeFoods, setActiveFoods] = useState(0);
  const [totalFoods, setTotalFoods] = useState(0);
  const [personCount, setPersonCount] = useState(2);

  useEffect(() => {
    setActiveFoods(getActiveFoods().length);
    setTotalFoods(getFoods().length);
  }, []);

  const handleStart = () => {
    const foods = getActiveFoods();
    if (foods.length < 2) return;
    createSession(personCount, foods);
    router.push("/picker/vote");
  };

  return (
    <div className="flex flex-col items-center gap-6 pt-4">
      <div className="text-center">
        <h2 className="text-xl font-bold">Start a Pick</h2>
        <p className="mt-2 text-sm text-muted">
          Pass the phone around — each person votes on what to eat.
        </p>
      </div>

      {totalFoods === 0 && (
        <div className="mt-4 rounded-2xl border border-card-border bg-card p-6 text-center text-muted shadow-sm">
          <p className="text-lg">No foods added yet.</p>
          <p className="mt-1 text-sm">Add some foods first, then come back!</p>
        </div>
      )}

      {totalFoods > 0 && activeFoods < 2 && (
        <div className="mt-4 rounded-2xl border border-card-border bg-card p-6 text-center text-muted shadow-sm">
          <p className="text-lg">Not enough active foods.</p>
          <p className="mt-1 text-sm">
            You need at least 2 active foods to start a pick.
            <br />
            Active foods: {activeFoods} / {totalFoods}
          </p>
        </div>
      )}

      {activeFoods >= 2 && (
        <>
          <div className="w-full rounded-2xl border border-card-border bg-card p-6 shadow-sm">
            <p className="mb-1 text-sm text-muted">
              Active foods available
            </p>
            <p className="text-3xl font-bold text-primary">{activeFoods}</p>
          </div>

          <div className="w-full">
            <label className="mb-2 block text-sm font-medium text-foreground">
              Number of people voting
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPersonCount(Math.max(2, personCount - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-card-border bg-card text-xl font-bold text-foreground transition-colors hover:bg-gray-50"
              >
                −
              </button>
              <span className="flex-1 rounded-xl border border-card-border bg-card px-4 py-3 text-center text-2xl font-bold tabular-nums">
                {personCount}
              </span>
              <button
                type="button"
                onClick={() => setPersonCount(Math.min(20, personCount + 1))}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-card-border bg-card text-xl font-bold text-foreground transition-colors hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="w-full rounded-2xl bg-primary px-6 py-4 text-lg font-bold text-white shadow-sm transition-colors hover:bg-primary-dark active:scale-[0.98]"
          >
            Start Voting →
          </button>
        </>
      )}
    </div>
  );
}
