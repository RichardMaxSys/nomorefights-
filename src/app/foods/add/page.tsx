"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { FoodCategory } from "@/lib/types";
import { FOOD_CATEGORIES } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { saveFood } from "@/lib/storage";

export default function AddFoodPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<FoodCategory>("Other");
  const [note, setNote] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const now = Date.now();
    saveFood({
      id: generateId(),
      name: name.trim(),
      category,
      note: note.trim(),
      active,
      createdAt: now,
      updatedAt: now,
    });
    router.push("/foods");
  };

  return (
    <div>
      <h2 className="mb-6 text-xl font-bold">Add Food</h2>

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
