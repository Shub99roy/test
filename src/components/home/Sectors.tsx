"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { sectorPath } from "@/lib/paths";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { sectors } from "@/content/practice";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import { Elevation } from "@/components/ui/Elevation";

export function Sectors() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const [name, text] = sectors[selection ?? 0];

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-title"
      className="py-16 lg:py-24"
    >
      <Label>Building types</Label>
      <div className="mt-5 mb-9 lg:mb-14 flex flex-wrap justify-between items-end gap-3">
        <h2 className="display" id="sectors-title">
        Project sectors
      </h2>
        <Link href="/sectors" className="text-link mt-3 min-h-11 text-sm font-bold">Explore all sectors <Arrow className="size-4" /></Link>
      </div>
      <Reveal className="grid grid-cols-2 lg:grid-cols-4 border-l border-t border-line">
        {sectors.map(([sector], i) => (
          <button
            key={sector}
            aria-haspopup="dialog"
            className="group border-r border-b border-line text-left p-4 pt-7 md:p-8 lg:p-6 xl:p-9 hover:text-clay transition-colors duration-300 focus-visible:-outline-offset-2"
            onClick={() => {
              setSelection(i);
              dialog.current?.showModal();
            }}
          >
            <Elevation sector={sector} />
            <span className="flex justify-between items-center gap-1 mt-6 text-[clamp(1rem,2.1vw,2.3rem)] font-serif tracking-tight">
              {sector}
              <Arrow className="shrink-0 size-4 sm:size-5 -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </button>
        ))}
      </Reveal>
      <dialog
        ref={dialog}
        className="m-auto w-[min(90%,34rem)] backdrop:bg-black/40 bg-transparent text-ink"
        aria-labelledby="sector"
        onClose={() => setSelection(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selection !== null && (
          <motion.div
            className="bg-white p-7 sm:p-12 relative"
            initial={reduce ? false : { opacity: 0.5, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.23 }}
          >
            <button
              className="absolute right-4 top-4 size-11 text-3xl font-light hover:text-clay transition-colors"
              aria-label="Close sector"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
            <Elevation sector={name} />
            <h3 id="sector" className="display mt-6">
              {name}
            </h3>
            <p className="leading-relaxed mt-5">{text}</p>
            <div>
              <Link
                href={sectorPath(name)}
                onNavigate={() => dialog.current?.close()}
                className="text-link font-bold text-sm mt-5"
              >
                Explore {name.toLowerCase()} <Arrow className="size-4" />
              </Link>
            </div>
            <StartProject
              className="action-solid mt-7"
              interest={{ sector: name }}
              beforeOpen={() => dialog.current?.close()}
            >
              Discuss your project <Arrow className="size-4 -rotate-45" />
            </StartProject>
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
