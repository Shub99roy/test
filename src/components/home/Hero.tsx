"use client";

import { useEffect } from "react";
import { stagger, useAnimate } from "framer-motion";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { LiquidGlassButton } from "@/components/ui/LiquidGlassButton";
import { Film } from "./Film";

export function Hero() {
  const [copy, animate] = useAnimate<HTMLDivElement>();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const entrance = animate("[data-reveal]", { opacity: [0.45, 1], y: [16, 0] }, {
      duration: 0.72, delay: stagger(0.08), ease: [0.22, 1, 0.36, 1],
    });
    const finish = () => { if (preference.matches) entrance.complete(); };
    preference.addEventListener("change", finish);
    return () => {
      preference.removeEventListener("change", finish);
      entrance.stop();
    };
  }, [animate]);

  return (
    <section id="home" aria-labelledby="heading" className="relative isolate flex min-h-svh items-center bg-[#302620] text-white">
      <Film />
      <div ref={copy} className="frame hero-content">
        <p data-reveal className="mb-6 flex items-center gap-3.5 text-[10px] font-semibold tracking-[.22em] text-white/90 uppercase md:mb-8 md:text-[11px]">
          <span aria-hidden="true" className="h-px w-8 bg-white/65" />
          Kolkata, India
        </p>
        <h1 id="heading" className="hero-heading font-serif font-[370] leading-[.97] tracking-[-.045em]">
          <span className="sr-only">Chakrabarti Group — </span>
          <span data-reveal className="block">Architecture.</span>
          <em data-reveal className="block font-[350]">Interiors.</em>
          <span data-reveal className="block">Engineering.</span>
        </h1>
        <div data-reveal className="mt-8 w-fit md:mt-10">
          <StartProject renderButton={(props) => (
            <LiquidGlassButton {...props} variant="frosted" />
          )}>Discuss your project</StartProject>
        </div>
      </div>
    </section>
  );
}
