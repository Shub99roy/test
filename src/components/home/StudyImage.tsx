"use client";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { studies } from "@/content/studies";

// Keep the last fully displayed study visible until its successor has decoded.
export function StudyImage({
  index,
  large = false,
}: {
  index: number;
  large?: boolean;
}) {
  const [displayed, setDisplayed] = useState(index);
  const [ready, setReady] = useState(index);
  const [error, setError] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const current = studies[index];
  const previous = studies[displayed];
  const sizes = large
    ? "(max-width: 640px) 200vw, 100vw"
    : "(min-width:1850px) 1680px, (max-width:640px) 1050px, 95vw";
  const className = large ? "object-cover sm:object-contain" : "object-cover";
  const visible = ready === index || displayed === index;
  return (
    <>
      {index !== displayed && (
        <Image
          src={previous.image}
          sizes={sizes}
          fill
          className={className}
          alt=""
          style={{ objectPosition: previous.position }}
        />
      )}
      <motion.div
        key={current.image}
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: visible ? 1 : 0,
          scale: visible || reduce ? 1 : 1.035,
        }}
        transition={{ duration: reduce ? 0 : 0.5, ease: [0.2, 0.65, 0.3, 1] }}
        onAnimationComplete={() => {
          if (visible) setDisplayed(index);
        }}
      >
        <Image
          fill
          priority={large || index === 0}
          loading="eager"
          src={current.image}
          alt={current.alt}
          sizes={sizes}
          className={className}
          style={{ objectPosition: current.position }}
          onLoad={() => {
            setReady(index);
            setError(null);
          }}
          onError={() => setError(index)}
        />
      </motion.div>
      {error === index && (
        <p role="status" className="absolute left-4 top-4 bg-white p-3 text-sm">
          Image unavailable. Please try another view.
        </p>
      )}
    </>
  );
}
