"use client";

import Image from "next/image";
import { useRef } from "react";

export function DesignComparison() {
  const frame = useRef<HTMLDivElement>(null);
  const sizes = "(min-width: 1867px) 1000px, (min-width: 1024px) 54vw, 90vw";
  return (
    <figure>
      <div ref={frame} className="relative isolate aspect-[1.5] select-none overflow-hidden rounded-2xl">
        <Image fill draggable={false} sizes={sizes} src="/images/studio/courtyard-visualisation.webp" alt="Terracotta screens above a stone veranda beside a courtyard tree" />
        <Image fill draggable={false} sizes={sizes} src="/images/studio/courtyard-sketch.webp" alt="Pencil study of the same courtyard from the same viewpoint" style={{ clipPath: "inset(0 calc(100% - var(--split, 48%)) 0 0)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: "var(--split, 48%)" }}>
          <span className="studio-caption absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-lg">‹ ›</span>
        </div>
        <span className="studio-caption absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs">Sketch</span>
        <span className="studio-caption absolute bottom-3 right-3 rounded-full px-3 py-1 text-xs">Visualisation</span>
        <input type="range" min="0" max="100" defaultValue="48" aria-label="Percentage of courtyard sketch visible" aria-valuetext="48% sketch"
          className="study-slider absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y appearance-none bg-transparent"
          onInput={({ currentTarget }) => {
            frame.current?.style.setProperty("--split", currentTarget.value + "%");
            currentTarget.setAttribute("aria-valuetext", currentTarget.value + "% sketch");
          }} />
      </div>
      <figcaption className="study-caption">Slide or use the arrow keys to compare the sketch and visualisation.</figcaption>
    </figure>
  );
}
