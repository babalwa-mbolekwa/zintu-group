"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Tent, Armchair, Table2, Toilet, Refrigerator, Speaker, Sparkles, Package, CookingPot } from "lucide-react";
import clsx from "clsx";
import { QuoteForm } from "./QuoteForm";

export type CatalogueItem = {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  description?: string;
  capacity?: string;
  price?: string | null;
  imageUrl?: string | null;
  imageAlt?: string;
};

const ICONS: Record<string, typeof Tent> = {
  tents: Tent,
  seating: Armchair,
  tables: Table2,
  toilets: Toilet,
  refrigeration: Refrigerator,
  sound: Speaker,
  decor: Sparkles,
  catering: CookingPot,
};

export function HireCatalogue({ items, categories }: { items: CatalogueItem[]; categories: { value: string; title: string }[] }) {
  const [filter, setFilter] = useState("all");
  const [qty, setQty] = useState<Record<string, number>>({});

  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const usedCategories = categories.filter((c) => items.some((i) => i.category === c.value));

  const selected = useMemo(
    () => items.filter((i) => (qty[i.id] ?? 0) > 0).map((i) => ({ name: i.name, qty: qty[i.id] })),
    [items, qty],
  );
  const totalUnits = selected.reduce((n, i) => n + i.qty, 0);

  const setItemQty = (id: string, value: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(9999, Number.isFinite(value) ? value : 0)) }));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ value: "all", title: "All items" }, ...usedCategories].map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => setFilter(c.value)}
            aria-pressed={filter === c.value}
            className={clsx(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === c.value ? "border-events bg-events text-white" : "border-line bg-white hover:border-events",
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const Icon = ICONS[item.category] ?? Package;
          const count = qty[item.id] ?? 0;
          return (
            <li key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-[4/3] bg-events-soft">
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt={item.imageAlt || item.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <div className="grid h-full place-items-center text-events/60">
                    <Icon className="size-16" strokeWidth={1.25} aria-hidden />
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{item.categoryLabel}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold">{item.name}</h3>
                {item.capacity && <p className="mt-1 text-sm font-medium text-events">{item.capacity}</p>}
                {item.description && <p className="mt-2 text-sm text-muted">{item.description}</p>}
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <p className="text-sm font-semibold">{item.price ?? "Price on request"}</p>
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => setItemQty(item.id, count - 1)}
                      disabled={count === 0}
                      className="grid size-9 place-items-center rounded-full hover:bg-paper disabled:opacity-30"
                      aria-label={`Fewer ${item.name}`}
                    >
                      <Minus className="size-4" />
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={count}
                      onChange={(e) => setItemQty(item.id, parseInt(e.target.value, 10))}
                      className="w-14 bg-transparent text-center text-sm font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      aria-label={`Quantity of ${item.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => setItemQty(item.id, count + 1)}
                      className="grid size-9 place-items-center rounded-full hover:bg-paper"
                      aria-label={`More ${item.name}`}
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {totalUnits > 0 && (
        <a
          href="#events-quote"
          className="fixed inset-x-4 bottom-20 z-30 flex items-center justify-between rounded-full bg-events px-6 py-4 font-semibold text-white shadow-xl sm:inset-x-auto sm:bottom-5 sm:left-1/2 sm:w-96 sm:-translate-x-1/2"
        >
          <span>
            {selected.length} item{selected.length > 1 ? "s" : ""} selected
          </span>
          <span>Request quote →</span>
        </a>
      )}

      <div id="events-quote" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl font-bold">Request a quote</h2>
        <p className="mt-2 text-muted">
          Pick items above, tell us the date and place, and we’ll confirm availability and send you a price — usually the same day.
        </p>
        <div className="mt-6">
          <QuoteForm division="events" items={selected} dateLabel="Event date" />
        </div>
      </div>
    </div>
  );
}
