"use client";

import { useEffect, useRef, useState } from "react";

export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const el = element;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }
    ).connection;
    const source = matchMedia("(max-width:720px) and (orientation:portrait)")
      .matches ? "/mobile.mp4" : "/architecture.mp4";
    let visible = !("IntersectionObserver" in window);
    const preference = document.querySelector<HTMLInputElement>("#pause-home-film");
    let autoplayBlocked = false;
    let request = 0;

    function sync() {
      const wantsPlayback = !preference?.checked && !motion.matches && !connection?.saveData;
      if (!wantsPlayback || !visible || document.hidden || document.querySelector("dialog[open]")) {
        request++;
        if (!el.paused) el.pause();
        return;
      }
      if (autoplayBlocked || el.error || !el.paused) return;

      // Keep the initial encode across viewport and orientation changes.
      if (!el.hasAttribute("src")) el.src = source;
      const playRequest = ++request;
      el.play().catch(() => {
        if (playRequest === request) autoplayBlocked = true;
      });
    }

    function preferenceChanged() {
      autoplayBlocked = false;
      sync();
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer?.observe(el);
    const dialogs = new MutationObserver(sync);
    document.querySelectorAll("dialog").forEach((dialog) => {
      dialogs.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    });
    preference?.addEventListener("change", preferenceChanged);
    motion.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      preference?.removeEventListener("change", preferenceChanged);
      request++;
      observer?.disconnect();
      dialogs.disconnect();
      motion.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      if (!el.paused) el.pause();
    };
  }, []);

  return (
    <div
      id="hero-film"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
      style={{ backgroundImage: "url(/opening.webp)" }}
    >
      <div className="film-viewport absolute inset-0 overflow-hidden">
        <video
          ref={video}
          muted
          playsInline
          loop
          preload="none"
          poster="/opening.webp"
          tabIndex={-1}
          onLoadedMetadata={({ currentTarget }) => {
            const { videoWidth, videoHeight, style } = currentTarget;
            if (videoWidth && videoHeight) {
              style.setProperty("--film-aspect", String(videoWidth / videoHeight));
              currentTarget.dataset.cover = "true";
            }
          }}
          onPlaying={({ currentTarget }) => { currentTarget.dataset.ready = "true"; }}
          onError={() => setFailed(true)}
          className={`absolute left-1/2 top-1/2 size-full max-w-none object-cover ${failed ? "hidden" : ""}`}
        />
      </div>
      <div className="film-shade absolute inset-0" />
    </div>
  );
}
