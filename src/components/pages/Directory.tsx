"use client";
import { useState } from "react";
import { More } from "./Elements";
export function Directory({
  entries,
}: {
  entries: { title: string; path: string; group: string; keywords: string }[];
}) {
  const [query, set] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = entries.filter((e) =>
    words.every((w) =>
      (e.title + " " + e.group + " " + e.keywords).toLowerCase().includes(w),
    ),
  );
  return (
    <div>
      <label className="eyebrow block mb-3" htmlFor="search">
        Search the site
      </label>
      <input
        id="search"
        type="search"
        autoComplete="off"
        value={query}
        onChange={(e) => set(e.target.value)}
        placeholder="Try housing or plumbing"
        className="w-full border-b border-ink py-4 font-serif text-2xl md:text-4xl placeholder:text-neutral-600"
      />
      <p role="status" className="my-6 text-sm">
        {matches.length
          ? matches.length + " " + (matches.length === 1 ? "page" : "pages")
          : "No matches. Try a service or building type."}
      </p>
      {query && <button className="text-link mb-6 min-h-11" onClick={() => { set(""); document.getElementById("search")?.focus(); }}>Clear search</button>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {[...new Set(matches.map((e) => e.group))].map((g) => (
          <section
            key={g}
            className="pt-6 border-t border-line flex flex-col items-start"
          >
            <h2 className="subhead mb-4">{g}</h2>
            {matches
              .filter((e) => e.group === g)
              .map((e) => (
                <More key={e.path} href={e.path}>
                  {e.title}
                </More>
              ))}
          </section>
        ))}
      </div>
    </div>
  );
}
