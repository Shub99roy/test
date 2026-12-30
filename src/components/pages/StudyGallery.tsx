"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Visual } from "@/content/assets";

export function StudyGallery({ views, title }: { views: Visual[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  function move(step: number) {
    setIndex(current => (current + step + views.length) % views.length);
  }
  return (
    <div className="grid gap-x-7 gap-y-8 sm:grid-cols-2">
      {views.map((view, i) => (
        <figure key={view.src} className={i === 0 ? "sm:col-span-2" : ""}>
          <button className="group relative block w-full overflow-hidden bg-stone-100" aria-label={"Enlarge view · " + view.alt}
            onClick={() => { setIndex(i); setExpanded(true); dialog.current?.showModal(); }}>
            <span className={i === 0 ? "block aspect-[1.4] md:aspect-[2.25]" : "block aspect-[1.5]"} />
            <Image fill priority={i === 0} src={view.src} alt={view.alt} sizes={i === 0 ? "90vw" : "(min-width:640px) 44vw, 90vw"}
              className="object-cover motion-safe:group-hover:scale-[1.035] transition-transform duration-700" />
            <span aria-hidden="true" className="studio-caption absolute bottom-4 right-4 grid size-10 place-items-center rounded-full">⤢</span>
          </button>
          <figcaption className="study-caption">{view.alt}</figcaption>
        </figure>
      ))}
      <dialog tabIndex={-1} ref={dialog} aria-label={title + " image viewer"} onClose={() => setExpanded(false)}
        className="m-auto h-dvh w-screen max-w-none bg-ink text-white backdrop:bg-ink"
        onKeyDown={e => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1); }
        }}>
        {expanded && <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-4 sm:p-7">
          <div className="flex justify-between items-center"><p>{title} · Concept study</p>
            <button autoFocus className="min-h-11 px-3" onClick={() => dialog.current?.close()}>Close ×</button></div>
          <div className="relative touch-pan-y" onTouchStart={e => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchCancel={() => { start.current = null; }} onTouchEnd={e => {
              if (!start.current) return;
              const dx = e.changedTouches[0].clientX - start.current.x;
              const dy = e.changedTouches[0].clientY - start.current.y;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
              start.current = null;
            }}>
            {views.map((view, i) => <Image key={view.src} src={view.src} fill alt={i === index ? view.alt : ""} sizes="100vw"
              className={"object-contain transition-opacity duration-300 " + (i === index ? "opacity-100" : "opacity-0")} />)}
          </div>
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
            <button className="size-11 rounded-full border border-white/40" aria-label="Previous view" onClick={() => move(-1)}>←</button>
            <p aria-live="polite" className="text-center text-sm leading-snug">{index + 1} / {views.length} · {views[index].alt}</p>
            <button className="size-11 rounded-full border border-white/40" aria-label="Next view" onClick={() => move(1)}>→</button>
          </div>
        </div>}
      </dialog>
    </div>
  );
}
