import Link from "next/link";
import { studio, fullName } from "@/content/practice";

// Vector interpretation of the entrance sign. Preserve the accessible company name.
export function Brand() {
  return (
    <Link
      href="/"
      aria-label={fullName + " home"}
      className="group inline-flex items-center gap-2 transition-opacity duration-300 hover:opacity-80"
    >
      <svg
        viewBox="0 0 40 68"
        className="w-8 lg:w-10"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          d="M21 31C37 10 35 -2 25 10C10 28 -1 55 11 51Q20 49 31 29C24 26 4 57 12 55L24 49"
          strokeWidth="3.8"
        />
        <path
          d="M33 30L10 64M7 51H22M9 55H20M12 49Q10 43 20 25"
          strokeWidth="2.7"
        />
      </svg>
      <span className="flex flex-col items-center gap-1">
        <svg
          viewBox="0 0 414 79"
          className="w-[154px] lg:w-[188px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="5.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M24 32C44 -15 9 15 5 47C2 74 29 45 41 12L22 59Q45 24 37 49T62 36M61 36C58 23 35 68 52 56L63 43Q49 79 78 9L61 58Q85 22 76 39Q69 46 70 45Q73 72 89 36L84 57L98 35Q111 32 99 48T119 37M120 36C120 24 94 65 110 57L122 42Q113 74 137 27Q151 -7 140 6Q130 17 121 57Q143 21 137 47Q133 60 128 55Q145 53 155 36M156 36C156 25 131 65 147 57L158 42Q145 75 172 35L166 57Q190 19 181 43T209 14Q181 78 209 48L218 34Q202 74 228 48M190 25L211 24M222 20L225 14" />
          <path d="M269 23C280 -11 246 5 241 39C236 68 258 48 262 35L245 75Q249 58 278 32L270 56Q294 16 283 46T319 32C310 23 289 60 304 56Q313 56 320 35Q317 57 332 34Q311 78 346 36Q332 77 369 14L344 75Q375 12 383 32Q389 49 365 55Q391 57 409 37" />
        </svg>
        <span className="text-[8.5px] lg:text-[10.5px] font-extrabold uppercase tracking-[.185em] leading-tight">
          {studio.designation}
        </span>
      </span>
    </Link>
  );
}
