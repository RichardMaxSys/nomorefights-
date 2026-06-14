"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import type { Food, FoodCategory } from "@/lib/types";
import { FOOD_CATEGORIES } from "@/lib/types";
import { getFoods, updateFood } from "@/lib/storage";

export default function EditFoodPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [name, setName] = useState("");
  const [category, setCategory] = useState<FoodCategory>("Other");
  const [note, setNote] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const foods = getFoods();
    const food = foods.find((f) => f.id === id);
    if (!food) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setName(food.name);
    setCategory(food.category);
    setNote(food.note);
    setActive(food.active);
    setLoading(false);
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    updateFood({
      id,
      name: name.trim(),
      category,
      note: note.trim(),
      active,
      createdAt: 0,
      updatedAt: Date.now(),
    });
    router.push("/foods");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        Loading...
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="mt-12 text-center">
        <p className="text-lg text-muted">Food not found.</p>
        <button
          onClick={() => router.push("/foods")}
          className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Foods
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-6 text-xl font-bold">Edit Food</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Food Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Pizza"
            required
            className="w-full rounded-xl border border-card-border bg-card px-4 py-3 text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary-light/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FoodCategory)}
            className="w-full rounded-xl border border-card-border bg-card px-4 py-3 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary-light/20"
          >
            {FOOD_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            Note <span className="text-muted">(optional)</span>
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Any details about this food..."
            rows={3}
            className="w-full resize-none rounded-xl border border-card-border bg-card px-4 py-3 text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary-light/20"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-5 w-5 rounded border-card-border text-primary focus:ring-primary-light/20"
          />
          <span className="text-sm font-medium text-foreground">
            Active (available for picking)
          </span>
        </label>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 rounded-xl border border-card-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim() || saving}
            className="flex-1 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
