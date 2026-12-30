"use client";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";

// Always render readable text, even before hydration or when scripts are blocked.
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={
        seen && !reduced
          ? { y: [10, 0], opacity: [0.78, 1] }
          : { y: 0, opacity: 1 }
      }
      transition={{
        duration: reduced ? 0 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
