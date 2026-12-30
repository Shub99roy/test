"use client";
import { usePathname } from "next/navigation";
import { routeGroup } from "@/lib/paths";
import Link from "next/link";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { sections, dial, studio } from "@/content/practice";
import { Brand } from "@/components/ui/Brand";
import { Arrow } from "@/components/ui/Arrow";
import { LiquidGlassButton } from "@/components/ui/LiquidGlassButton";
import { StartProject } from "@/components/enquiry/ProjectBrief";

const primaryLinks = sections.filter(({ id }) => id !== "home");

function NavProjectButton({
  className,
  overFilm = false,
  snapshot,
  beforeOpen,
}: {
  className: string;
  overFilm?: boolean;
  snapshot?: string;
  beforeOpen?: () => void;
}) {
  return (
    <StartProject
      className={className}
      beforeOpen={beforeOpen}
      renderButton={(props) => <LiquidGlassButton {...props} overFilm={overFilm} snapshot={snapshot} />}
    >
      Start a project
    </StartProject>
  );
}

export function Header() {
  const pathname = usePathname();
  const active = routeGroup(pathname || "/404");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    setOpen(false);
    let frame = 0;
    function update() {
      const offset = window.scrollY;
      setSolid((previous) => offset > (previous ? 32 : 64));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
    }
    function resize() {
      if (!document.querySelector('dialog[open], header[data-menu-open="true"]'))
        document.documentElement.style.setProperty(
          "--gutter",
          innerWidth - document.documentElement.clientWidth + "px",
        );
      if (innerWidth >= 1280) setOpen(false);
      if (active === "home") update();
    }
    resize();
    if (active === "home") window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [active, pathname]);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) menu.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [open]);

  function closeMenu() {
    toggle.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  const glass = active === "home" && !solid && !open;
  return (
    <header
      data-glass={glass}
      data-menu-open={open}
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,color] duration-300 ${glass ? "text-white" : "bg-white text-ink shadow-[0_1px_0_#0002]"}`}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          closeMenu();
        }
        if (open && e.key === "Tab") {
          const last = menu.current?.querySelector("a[href^='tel:']");
          if (e.shiftKey && e.target === toggle.current) {
            e.preventDefault();
            (last as HTMLAnchorElement | null)?.focus();
          } else if (!e.shiftKey && e.target === last) {
            e.preventDefault();
            toggle.current?.focus();
          }
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div
        className={`frame nav-frame h-[72px] md:h-[76px] xl:h-[88px] flex justify-between items-center gap-5 border-b xl:grid xl:max-w-[1440px] xl:grid-cols-[1fr_auto_1fr] xl:justify-items-start xl:gap-x-4 ${glass ? "border-white/20" : "border-transparent"}`}
      >
        <Brand />
        <nav
          aria-label="Main"
          className="hidden xl:flex items-center gap-[clamp(1rem,calc(6vw_-_3rem),3.5rem)] whitespace-nowrap text-sm font-semibold"
        >
          {primaryLinks.map((s) => (
            <Link
              key={s.id}
              href={"/" + s.id}
              aria-current={active === s.id ? "location" : undefined}
              className="relative inline-flex min-h-11 items-center after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:opacity-70 after:transition-transform after:duration-300 after:ease-draw hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=location]:after:scale-x-100 aria-[current=location]:after:bg-clay"
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <NavProjectButton
          className="hidden justify-self-end xl:inline-flex"
          overFilm={glass}
          snapshot={active === "home" ? "#hero-film" : undefined}
        />
        <button
          ref={toggle}
          className="flex items-center xl:hidden gap-3 h-12 text-sm font-semibold"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="grid gap-[7px] w-6">
            <span
              className={`h-px bg-current transition-transform ${open ? "translate-y-1 rotate-45" : ""}`}
            />
            <span
              className={`h-px bg-current transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-[var(--nav-height)] bottom-0 bg-black/40 xl:hidden"
          onPointerDown={closeMenu}
        />
      )}
      <nav
        ref={menu}
        id="mobile-nav"
        aria-label="Mobile"
        inert={!open}
        className={`xl:hidden grid absolute inset-x-0 top-full bg-white text-ink transition-[grid-template-rows,visibility] duration-300 ease-draw ${open ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"}`}
      >
        <div className="overflow-hidden">
          <div className="max-h-[calc(100dvh-var(--nav-height))] overflow-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
            {primaryLinks.map((s, index) => (
              <Link
                prefetch={false}
                key={s.id}
                style={{ animationDelay: `${index * 28}ms` }}
                href={"/" + s.id}
                aria-current={s.id === active ? "location" : undefined}
                className="frame flex items-center justify-between border-t border-line text-2xl font-serif py-3 pr-2 aria-[current=location]:text-clay"
              >
                <span className="nav-menu-label">{s.label}</span>
                <Arrow className="size-5 rotate-45" />
              </Link>
            ))}
            <div className="frame flex flex-wrap gap-x-6 py-3 border-t border-line text-sm font-semibold">
              <Link href="/" prefetch={false} aria-current={active === "home" ? "page" : undefined} className="py-3">
                Home
              </Link>
              <Link href="/media" aria-current={pathname === "/media" ? "page" : undefined} prefetch={false} className="py-3">
                Films & media
              </Link>
              <Link href="/questions" aria-current={pathname === "/questions" ? "page" : undefined} prefetch={false} className="py-3">
                FAQ
              </Link>
            </div>
            <div className="frame pb-6 pt-2 grid gap-4">
              <NavProjectButton className="inline-flex justify-self-center" beforeOpen={closeMenu} />
              <a
                href={"tel:" + dial}
                className="py-2 font-bold text-center text-sm"
              >
                Call {studio.phone}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
