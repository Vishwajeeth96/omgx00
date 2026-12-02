"use client";

import { useState } from "react";

export default function Accordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="acc">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="acc-item" key={item.q}>
            <button
              type="button"
              className="acc-trigger"
              aria-expanded={isOpen}
              aria-controls={`acc-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {item.q}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            {isOpen && (
              <div className="acc-panel" id={`acc-${i}`}>
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
