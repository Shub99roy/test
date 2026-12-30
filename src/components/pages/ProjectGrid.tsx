"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { studies } from "@/content/studies";
import { sectors } from "@/content/practice";
import { sectorPath } from "@/lib/paths";
import { More, StudyCard } from "./Elements";
export function ProjectGrid() {
  const reduce = useReducedMotion();
  const [filter, set] = useState("All");
  const visible = studies.filter(
    (x) => filter === "All" || x.sector === filter,
  );
  return (
    <section aria-label="Project archive">
      <div
        className="flex flex-wrap gap-x-6 lg:gap-x-9 border-y border-line py-2"
        role="group"
        aria-label="Filter projects by sector"
      >
        {["All", ...sectors.map((x) => x[0])].map((x) => (
          <button
            key={x}
            aria-pressed={filter === x}
            className="relative text-sm font-semibold min-h-11 hover:text-clay aria-pressed:text-clay transition-colors"
            onClick={() => set(x)}
          >
            {x}
            {filter === x && <motion.span aria-hidden="true" layoutId={reduce ? undefined : "project-filter"} transition={{ duration: reduce ? 0 : 0.28 }} className="absolute inset-x-0 bottom-1 h-px bg-clay" />}
          </button>
        ))}
      </div>
      <div className="my-4 flex justify-between items-center min-h-11 gap-3">
        <h2 aria-live="polite" className="eyebrow">
          {visible.length} concept {visible.length === 1 ? "study" : "studies"}
        </h2>
        {filter !== "All" ? (
          <More href={sectorPath(filter)}>Explore {filter}</More>
        ) : (
          <More href="/media">Watch film</More>
        )}
      </div>
      <div
        className="grid portfolio-grid min-h-[45svh] content-start md:grid-cols-6 gap-x-7 gap-y-12"
      >
        {!visible.length && <p>No studies in this sector yet. Choose All to browse the portfolio.</p>}
        {visible.map((x, index) => (
          <div key={x.title} className="portfolio-item"><StudyCard study={x} sizes={index % 6 === 0 ? "90vw" : "(max-width:767px) 90vw, 45vw"} /></div>
        ))}
      </div>
    </section>
  );
}
