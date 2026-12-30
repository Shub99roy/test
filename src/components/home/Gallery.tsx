"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, type TouchEvent } from "react";
import { studies } from "@/content/studies";
import { Label } from "@/components/ui/Label";
import { projectPath } from "@/lib/paths";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { Arrow } from "@/components/ui/Arrow";
import { StudyImage } from "./StudyImage";

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const touch = useRef<number[] | null>(null);
  const item = studies[index],
    detail = item;
  const move = (d: number) =>
    setIndex((i) => (i + d + studies.length) % studies.length);
  function scroll(d: number) {
    const el = track.current!;
    const count = innerWidth >= 768 ? 2 : 1;
    const step =
      el.children[1].getBoundingClientRect().left -
      el.children[0].getBoundingClientRect().left;
    const stop = studies.length - count;
    const target =
      d > 0
        ? position >= stop
          ? 0
          : Math.min(stop, position + count)
        : position === 0
          ? stop
          : Math.max(0, position - count);
    el.scrollTo({
      left: target * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function swipe(e: TouchEvent) {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current[0];
    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(t.clientY - touch.current[1]) * 1.5
    )
      move(dx < 0 ? 1 : -1);
    touch.current = null;
  }
  const controls = (large = false) => (
    <div className="flex gap-2">
      {[-1, 1].map((d) => (
        <button
          key={d}
          onClick={() => (large ? move(d) : scroll(d))}
          aria-label={
            (d < 0 ? "Previous" : "Next") + (large ? " image" : " studies")
          }
          className="size-11 grid place-items-center border border-neutral-400 hover:text-white hover:bg-ink hover:border-ink rounded-full transition duration-300 active:scale-95"
        >
          <Arrow className={d < 0 ? "size-5 rotate-180" : "size-5"} />
        </button>
      ))}
    </div>
  );
  return (
    <section
      id="studies"
      aria-labelledby="gallery-title"
      className="border-t border-line pt-12 lg:pt-20 pb-16 lg:pb-24"
    >
      <Label>Concept visualisations</Label>
      <div className="mt-5 mb-8 flex items-center justify-between gap-3">
        <h2
          id="gallery-title"
          className="display max-sm:text-[clamp(1.8rem,8vw,2.6rem)]!"
        >
          Design studies
        </h2>
        {controls()}
      </div>
      <div
        ref={track}
        className="flex gap-5 lg:gap-8 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={(e) => {
          const n = e.currentTarget;
          const step =
            n.children[1].getBoundingClientRect().left -
            n.children[0].getBoundingClientRect().left;
          setPosition(Math.round(n.scrollLeft / step));
        }}
      >
        {studies.map((s, i) => (
          <button
            key={s.image}
            className="group snap-start shrink-0 w-full md:w-[calc(50%-10px)] lg:w-[calc(50%-16px)] text-left focus-visible:-outline-offset-4"
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              setOpen(true);
              dialog.current?.showModal();
            }}
          >
            <span className="relative block aspect-[.93] md:aspect-[1.32] overflow-hidden">
              <Image
                fill
                alt=""
                src={s.image}
                sizes="(min-width: 1850px) 1500px, (min-width:768px) 85vw, 230vw"
                quality={86}
                style={{ objectPosition: s.position }}
                className="object-cover motion-safe:group-hover:scale-105 transition-transform duration-700 ease-draw"
              />
              <span className="absolute bottom-4 right-4 sm:right-6 sm:bottom-6 size-11 grid place-items-center rounded-full bg-white text-ink group-hover:bg-ink group-hover:text-white transition duration-300">
                <Arrow className="size-5 -rotate-45" />
              </span>
            </span>
            <span className="flex items-baseline gap-4 pt-5 pb-1">
              <span aria-hidden="true" className="text-xs font-bold text-clay">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[clamp(1.6rem,2.5vw,3rem)] leading-tight tracking-tight">
                {s.title}
              </span>
            </span>
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="h-[2px] mt-6 bg-line overflow-hidden">
        <span
          style={{
            width: 100 / studies.length + "%",
            transform: "translateX(" + position * 100 + "%)",
          }}
          className="block md:after:block md:after:size-full md:after:bg-clay md:after:translate-x-full origin-left h-full bg-clay transition-transform duration-500"
        />
      </div>
      <Link href="/projects" className="text-link mt-8 font-bold text-sm">
        Browse all projects <Arrow className="size-4" />
      </Link>
      <dialog
        className="m-auto bg-white text-ink w-screen h-dvh"
        aria-label="Design study"
        ref={dialog}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="frame flex flex-col h-full">
          <div className="flex justify-between items-center py-4">
            <Label>Concept study</Label>
            <button
              className="min-h-11 flex items-center gap-3 font-bold hover:text-clay transition-colors"
              onClick={() => dialog.current?.close()}
            >
              Close{" "}
              <span className="text-3xl font-light" aria-hidden="true">
                ×
              </span>
            </button>
          </div>
          <div
            className="relative flex-1 min-h-48 max-sm:max-h-[78vw] overflow-hidden"
            onTouchStart={(e) => {
              const t = e.touches[0];
              touch.current =
                e.touches.length === 1 ? [t.clientX, t.clientY] : null;
            }}
            onTouchEnd={swipe}
          >
            {open && <StudyImage large index={index} />}
          </div>
          <div className="grid gap-5 lg:gap-12 lg:grid-cols-[1fr_1.4fr_auto] items-start py-7 lg:py-10">
            <div aria-live="polite">
              <p className="eyebrow text-clay">
                {index + 1} / {studies.length} &nbsp; {detail.sector}
              </p>
              <h3 className="mt-2 text-3xl lg:text-4xl leading-tight tracking-tight font-serif">
                {item.title}
              </h3>
            </div>
            <div>
              <p className="leading-relaxed">{detail.description}</p>
              <Link
                href={projectPath(item.title)}
                onNavigate={() => dialog.current?.close()}
                className="text-link font-bold text-sm mt-3 min-h-11 mr-6"
              >
                Read full study <Arrow className="size-4" />
              </Link>
              <StartProject
                beforeOpen={() => dialog.current?.close()}
                interest={{
                  sector: detail.sector,
                  service: detail.service,
                  study: item.title,
                }}
                className="text-link font-bold text-sm mt-3 min-h-11"
              >
                Discuss a similar project{" "}
                <Arrow className="size-4 -rotate-45" />
              </StartProject>
            </div>
            {controls(true)}
          </div>
        </div>
      </dialog>
    </section>
  );
}
