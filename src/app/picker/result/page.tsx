"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getSession,
  calculateResults,
  saveResultToHistory,
  clearSession,
} from "@/lib/vote-engine";
import type { ResultData } from "@/lib/vote-engine";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<ResultData | null>(null);
  const [personCount, setPersonCount] = useState(0);
  const [saved, setSaved] = useState(false);
  const [noSession, setNoSession] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setNoSession(true);
      return;
    }
    setPersonCount(session.personCount);
    const res = calculateResults();
    setResult(res);
  }, []);

  const handleSave = () => {
    if (!result) return;
    saveResultToHistory(result, personCount);
    setSaved(true);
  };

  const handleNewPick = () => {
    clearSession();
    router.push("/picker");
  };

  const handleGoHome = () => {
    clearSession();
    router.push("/");
  };

  if (noSession) {
    return (
      <div className="mt-12 text-center">
        <p className="text-lg text-muted">No results to show.</p>
        <button
          onClick={() => router.push("/picker")}
          className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Start a Pick
        </button>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        Calculating results...
      </div>
    );
  }

  const scoreColors = ["text-yes", "text-maybe", "text-no"];

  return (
    <div className="flex flex-col items-center gap-6 pt-2">
      {/* Winner card */}
      <div className="w-full rounded-3xl border-2 border-primary bg-card p-6 text-center shadow-md">
        {result.tied && (
          <p className="mb-2 text-sm font-medium text-maybe">
            🤝 It was a tie! We picked one at random.
          </p>
        )}
        <p className="text-sm font-medium text-muted">The winner is...</p>
        <h2 className="mt-2 text-3xl font-extrabold text-primary-dark">
          {result.winnerName}
        </h2>
        <p className="mt-1 text-sm text-muted">{result.winnerCategory}</p>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
          <span>{personCount} voters</span>
        </div>
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={saved}
        className={`w-full rounded-2xl py-3.5 text-center font-bold transition-all ${
          saved
            ? "bg-green-100 text-green-700"
            : "bg-primary text-white shadow-sm hover:bg-primary-dark active:scale-[0.98]"
        }`}
      >
        {saved ? "✓ Saved to History" : "Save to History"}
      </button>

      {/* Score breakdown */}
      <div className="w-full">
        <h3 className="mb-3 text-sm font-semibold text-muted">
          Score Breakdown
        </h3>
        <div className="flex flex-col gap-2">
          {result.scores.map((entry, i) => {
            const maxScore = result.scores[0].score;
            const pct = maxScore > 0 ? (entry.score / maxScore) * 100 : 0;
            return (
              <div
                key={entry.foodName}
                className="rounded-xl border border-card-border bg-card px-4 py-3"
              >
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium">{entry.foodName}</span>
                  <span
                    className={`font-bold ${scoreColors[i] ?? "text-muted"}`}
                  >
                    {entry.score}
                    {entry.score === maxScore && entry.score > 0 ? " 👑" : ""}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-primary-light transition-all"
                    style={{ width: `${Math.max(pct, 4)}%` }}
                  />
                </div>
                <span className="mt-0.5 block text-xs text-muted">
                  {entry.foodCategory}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex w-full gap-3">
        <button
          onClick={handleGoHome}
          className="flex-1 rounded-xl border border-card-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-gray-50"
        >
          Home
        </button>
        <button
          onClick={handleNewPick}
          className="flex-1 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark active:scale-[0.98]"
        >
          New Pick
        </button>
      </div>
    </div>
  );
}
