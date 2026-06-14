"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Food } from "@/lib/types";
import { getFoods, updateFood, deleteFood } from "@/lib/storage";

type Filter = "all" | "active" | "inactive";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Fast Food": "bg-orange-100 text-orange-800",
  Homemade: "bg-green-100 text-green-800",
  Healthy: "bg-emerald-100 text-emerald-800",
  Snacks: "bg-yellow-100 text-yellow-800",
  Dessert: "bg-pink-100 text-pink-800",
  Other: "bg-gray-100 text-gray-800",
};

export default function FoodsPage() {
  const router = useRouter();
  const [foods, setFoods] = useState<Food[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const load = useCallback(() => setFoods(getFoods()), []);

  useEffect(() => {
    load();
  }, [load]);

  const handleToggle = (food: Food) => {
    updateFood({ ...food, active: !food.active, updatedAt: Date.now() });
    load();
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this food?")) return;
    deleteFood(id);
    load();
  };

  const filtered =
    filter === "all"
      ? foods
      : foods.filter((f) => (filter === "active" ? f.active : !f.active));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">Manage Foods</h2>
        <Link
          href="/foods/add"
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark active:scale-[0.97]"
        >
          + Add Food
        </Link>
      </div>

      <div className="mb-4 flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-primary-light text-white"
                : "bg-card text-muted border border-card-border hover:bg-primary-light/10"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 text-center text-muted">
          <p className="text-lg">No foods yet.</p>
          <p className="mt-1 text-sm">
            {filter !== "all"
              ? "Try changing the filter."
              : "Add your first food above!"}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {filtered.map((food) => (
          <div
            key={food.id}
            className={`rounded-2xl border bg-card p-4 shadow-sm transition-all ${
              food.active ? "border-card-border" : "border-gray-200 opacity-60"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-semibold">{food.name}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      CATEGORY_COLORS[food.category] ??
                      CATEGORY_COLORS.Other
                    }`}
                  >
                    {food.category}
                  </span>
                </div>
                {food.note && (
                  <p className="mt-1 text-sm text-muted line-clamp-2">
                    {food.note}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleToggle(food)}
                className={`shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  food.active
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {food.active ? "Active" : "Inactive"}
              </button>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => router.push(`/foods/${food.id}/edit`)}
                className="rounded-lg bg-primary-light/10 px-3 py-1.5 text-xs font-medium text-primary-dark transition-colors hover:bg-primary-light/20"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(food.id)}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
