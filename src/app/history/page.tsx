"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getHistory, clearHistory } from "@/lib/storage";
import { formatDate } from "@/lib/utils";
import type { HistoryEntry } from "@/lib/types";

export default function HistoryPage() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  const load = useCallback(() => setEntries(getHistory()), []);

  useEffect(() => {
    load();
  }, [load]);

  const handleClear = () => {
    if (!confirm("Clear all history? This cannot be undone.")) return;
    clearHistory();
    load();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">History</h2>
        {entries.length > 0 && (
          <button
            onClick={handleClear}
            className="rounded-lg bg-red-50 px-4 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100"
          >
            Clear All
          </button>
        )}
      </div>

      {entries.length === 0 && (
        <div className="mt-12 text-center text-muted">
          <p className="text-lg">No history yet.</p>
          <p className="mt-1 text-sm">
            Start a pick and save the result — it shows up here.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {entries.map((entry) => {
          const maxScore = Math.max(...entry.scores.map((s) => s.score));
          return (
            <div
              key={entry.id}
              className="rounded-2xl border border-card-border bg-card p-4 shadow-sm"
            >
              {/* Winner + date */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🏆</span>
                    <h3 className="font-bold text-foreground">
                      {entry.winnerName}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {entry.winnerCategory}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted">
                  {formatDate(entry.date)}
                </span>
              </div>

              {/* Voter count + scores summary */}
              <div className="mt-3 border-t border-card-border pt-3">
                <p className="text-xs text-muted">
                  {entry.personCount}{" "}
                  {entry.personCount === 1 ? "voter" : "voters"}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {entry.scores.slice(0, 5).map((s) => (
                    <span
                      key={s.foodName}
                      className="text-xs"
                    >
                      <span className="font-medium">{s.foodName}</span>{" "}
                      <span
                        className={
                          s.score === maxScore && s.score > 0
                            ? "font-bold text-primary"
                            : "text-muted"
                        }
                      >
                        {s.score}
                      </span>
                    </span>
                  ))}
                  {entry.scores.length > 5 && (
                    <span className="text-xs text-muted">
                      +{entry.scores.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {entries.length > 0 && (
        <div className="mt-8 text-center">
          <Link
            href="/picker"
            className="inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
          >
            Start a New Pick
          </Link>
        </div>
      )}
    </div>
  );
}
