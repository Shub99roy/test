"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Arrow } from "@/components/ui/Arrow";

export function StudioLayout({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, { once: true, amount: 0.12 });
  return (
    <section ref={section} id="practice" aria-labelledby="practice-title" data-visible={visible}
      className="studio-layout grid gap-y-6 bg-white py-14 md:py-20 lg:grid-cols-[minmax(0,37fr)_minmax(0,63fr)] lg:gap-x-[clamp(2rem,3.5vw,4rem)] lg:py-[clamp(75px,6vw,100px)]">
      {children}
    </section>
  );
}

const StudioLink = motion.create(Link);

export function InsideStudioLink() {
  const reduce = useReducedMotion();
  return (
    <StudioLink href="/studio" className="studio-link inline-flex min-h-11 w-fit items-center gap-3.5 font-semibold"
      initial="rest" animate="rest" whileHover="hover" whileTap="press">
      <span className="studio-link-label">Inside our studio</span>
      <motion.span aria-hidden="true" className="studio-pearl grid size-10 place-items-center rounded-full"
        variants={reduce ? {} : { rest: { scale: 1 }, hover: { scale: 1.06 }, press: { scale: 0.96 } }}
        transition={{ type: "spring", stiffness: 310, damping: 26 }}>
        <Arrow className="size-4 -rotate-45" />
      </motion.span>
    </StudioLink>
  );
}
