"use client";

import { useEffect, useId, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { motion, useMotionTemplate, useSpring } from "framer-motion";
import { Arrow } from "./Arrow";

const spring = { type: "spring", stiffness: 320, damping: 26, mass: 0.7 } as const;
const navSpring = { ...spring, damping: 28, mass: 0.75 };
const buttonMotion = { rest: { scale: 1, y: 0 }, hover: { scale: 1.025, y: -1 }, press: { scale: 0.975, y: 0 } };
const ivoryMotion = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.025, y: -2 },
  press: { scale: 0.97, y: 0 },
};
const arrowMotion = { rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 }, press: { x: 1, y: -1 } };

interface LiquidLens {
  destroy(): void;
}

// liquid-gl 3.0.0 ships JavaScript only. This is the subset of its API used here.
interface LiquidOptions {
  target: string;
  snapshot: string;
  resolution: number;
  content: false;
  refraction: number;
  bevelDepth: number;
  bevelWidth: number;
  shadow: false;
  specular: boolean;
  reveal: "none";
  on: { init(): void };
}

type LiquidGlassButtonProps = Pick<
  ComponentPropsWithoutRef<"button">,
  "children" | "className" | "onClick" | "type" | "aria-haspopup"
> & {
  variant?: "transparent" | "frosted";
  overFilm?: boolean;
  snapshot?: string;
};

export function LiquidGlassButton({
  children,
  className = "",
  variant = "transparent",
  overFilm = false,
  snapshot,
  type = "button",
  ...props
}: LiquidGlassButtonProps) {
  const frosted = variant === "frosted";
  const button = useRef<HTMLButtonElement>(null);
  const lensId = useId();
  const [reducedMotion, setReducedMotion] = useState(true);
  const lightX = useSpring(50, spring);
  const lightY = useSpring(30, spring);
  const highlight = useMotionTemplate`radial-gradient(ellipse 92px 52px at ${lightX}% ${lightY}%, rgb(255 255 255 / 26%), transparent)`;

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const trigger = button.current;
    const header = trigger?.closest("header");
    if (!snapshot || !trigger || !header) return;

    const capableViewport = matchMedia(
      "(min-width: 1280px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: EventTarget & { saveData?: boolean };
    };
    let lens: LiquidLens | LiquidLens[] | undefined;
    let attempted = false;
    let timeout: number | undefined;
    let generation = 0;

    function dispose() {
      generation++;
      window.clearTimeout(timeout);
      trigger?.removeAttribute("data-optical");
      const currentLens = lens;
      lens = undefined;
      if (Array.isArray(currentLens)) currentLens.forEach((item) => item.destroy());
      else currentLens?.destroy();
    }

    async function sync() {
      if (
        !capableViewport.matches || device.connection?.saveData ||
        (device.deviceMemory ?? 8) < 4 || (device.hardwareConcurrency || 8) < 4
      ) {
        dispose();
        attempted = false;
        return;
      }
      if (attempted || !snapshot || !document.querySelector(snapshot)) return;
      const current = ++generation;
      attempted = true;

      try {
        // @ts-expect-error liquid-gl does not publish TypeScript declarations.
        const liquidGlass = await import("liquid-gl");
        if (generation !== current) return;
        const createLens = liquidGlass.default as (options: LiquidOptions) => LiquidLens | LiquidLens[] | undefined;
        timeout = window.setTimeout(dispose, 8000);
        lens = createLens({
          target: `#${CSS.escape(lensId)}`,
          snapshot,
          resolution: 0.65,
          content: false,
          refraction: 0.0025,
          bevelDepth: 0.024,
          bevelWidth: 0.16,
          shadow: false,
          specular: true,
          reveal: "none",
          on: {
            init() {
              if (generation !== current) return;
              window.clearTimeout(timeout);
              trigger?.setAttribute("data-optical", "true");
            },
          },
        });
      } catch {
        if (generation === current) dispose();
      }
    }

    function contextLost(event: Event) {
      if (event.target instanceof HTMLCanvasElement && event.target.parentElement === header) dispose();
    }

    capableViewport.addEventListener("change", sync);
    device.connection?.addEventListener("change", sync);
    header.addEventListener("webglcontextlost", contextLost, true);
    void sync();
    return () => {
      capableViewport.removeEventListener("change", sync);
      device.connection?.removeEventListener("change", sync);
      header.removeEventListener("webglcontextlost", contextLost, true);
      dispose();
    };
  }, [lensId, snapshot]);

  return (
    <motion.button
      {...props}
      ref={button}
      type={type}
      data-over-film={overFilm}
      data-variant={variant}
      className={`liquid-glass-button relative ${frosted ? "inline-flex" : ""} h-12 w-fit shrink-0 items-center justify-center gap-3.5 whitespace-nowrap rounded-full px-6 text-sm font-semibold ${className}`}
      initial={false}
      animate="rest"
      whileHover={reducedMotion ? undefined : "hover"}
      whileTap={reducedMotion ? undefined : "press"}
      onHoverStart={frosted ? () => button.current?.setAttribute("data-hovered", "") : undefined}
      onHoverEnd={frosted ? () => button.current?.removeAttribute("data-hovered") : undefined}
      variants={frosted ? ivoryMotion : buttonMotion}
      transition={frosted ? { ...spring, stiffness: 300, damping: 27 } : navSpring}
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        lightX.set(((event.clientX - rect.left) / rect.width) * 100);
        lightY.set(((event.clientY - rect.top) / rect.height) * 100);
      }}
      onPointerLeave={() => {
        if (reducedMotion) return;
        lightX.set(50);
        lightY.set(30);
      }}
    >
      {snapshot && (
        <span id={lensId} aria-hidden="true" className="liquid-glass-lens pointer-events-none absolute inset-0 rounded-[inherit]" />
      )}
      <span aria-hidden="true" className="liquid-glass-surface pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border">
        <motion.span className="liquid-glass-reflection absolute inset-0" style={{ backgroundImage: highlight }} />
      </span>
      <span className="relative">{children}</span>
      {frosted ? (
        <span aria-hidden="true" className="ivory-arrow pointer-events-none relative size-[18px] overflow-hidden">
          <Arrow className="absolute inset-0 size-full -rotate-45" />
          <Arrow className="absolute inset-0 size-full -rotate-45" />
        </span>
      ) : (
        <motion.span aria-hidden="true" className="liquid-glass-arrow relative" variants={arrowMotion} transition={navSpring}>
          <Arrow className="size-4 -rotate-45" />
        </motion.span>
      )}
    </motion.button>
  );
}
