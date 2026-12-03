"use client";
import { useState } from "react";

/** Slowly moving ribbon of treatment names. Decorative, with a pause control. */
export default function Marquee({ items, pause, play }: { items: string[]; pause: string; play: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative border-y border-line bg-white/60 py-3">
      <div aria-hidden="true" className="overflow-hidden">
        <div className="marquee flex w-max" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {items.map((x) => (
                <li key={x} className="flex items-center whitespace-nowrap text-brand-deep">
                  <span className="px-6">{x}</span><span className="size-1.5 rotate-45 bg-brand/40" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? play : pause}
        className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-white text-brand-deep motion-reduce:hidden">
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">{paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3v14H7zM14 5h3v14h-3z" />}</svg>
      </button>
    </div>
  );
}
