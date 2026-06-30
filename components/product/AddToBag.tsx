"use client";

import { useState } from "react";

/*
  Size selection + add-to-bag. The add action is STUBBED.
  ───────────────────────────────────────────────────────────
  CONNECT HERE: replace `onAdd` with a real cart mutation
  (Shopify Storefront `cartLinesAdd`, or your cart context).
  ───────────────────────────────────────────────────────────
*/
export function AddToBag({
  productName,
  sizes,
}: {
  productName: string;
  sizes: string[];
}) {
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  function onAdd() {
    if (!size) {
      setError(true);
      return;
    }
    setError(false);
    // CONNECT HERE — add `{ productName, size }` to the real cart.
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <span className="text-eyebrow text-ink">Size</span>
        {/* TODO: link to a real size guide */}
        <button type="button" className="text-eyebrow text-stone transition-colors hover:text-clay">
          Size guide
        </button>
      </div>

      <div role="radiogroup" aria-label="Select a size" className="mt-3 flex flex-wrap gap-2">
        {sizes.map((s) => {
          const selected = s === size;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => {
                setSize(s);
                setError(false);
              }}
              className={`min-w-[3rem] border px-4 py-2.5 text-sm transition-colors ${
                selected
                  ? "border-ink bg-ink text-bone"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-[1.25rem] text-sm ${error ? "text-clay" : "text-stone"}`}
      >
        {error ? "Please select a size." : added ? `Added ${productName} to your bag.` : ""}
      </p>

      <button
        type="button"
        onClick={onAdd}
        className="mt-3 w-full bg-ink py-4 text-eyebrow text-bone transition-colors hover:bg-clay"
      >
        {added ? "Added — view bag" : "Add to bag"}
      </button>
    </div>
  );
}
