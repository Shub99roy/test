import Link from "next/link";
import { Brand } from "@/components/ui/Brand";
import { Arrow } from "@/components/ui/Arrow";
import { fullName, services, sectors, dial, studio } from "@/content/practice";
import { servicePath, sectorPath } from "@/lib/paths";
const columns = [
  {
    name: "Explore",
    links: [
      ["Projects", "/projects"],
      ["Studio", "/studio"],
      ["Our approach", "/approach"],
      ["Journal", "/journal"],
      ["Films & media", "/media"],
      ["Careers", "/careers"],
      ["Common questions", "/questions"],
      ["Contact", "/contact"],
    ],
  },
  {
    name: "Expertise",
    links: services.map((s) => [s.title, servicePath(s.title)]),
  },
  { name: "Sectors", links: sectors.map(([n]) => [n, sectorPath(n)]) },
];
export function Footer() {
  return (
    <footer className="frame border-t border-line pt-14 text-sm">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_.8fr] gap-x-5 gap-y-10 pb-14">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col items-start gap-4">
          <Brand />
          <p className="mt-3 leading-relaxed">
            {studio.floor}, {studio.building}
            <br />
            {studio.street}, {studio.city} {studio.postalCode}
          </p>
          <a className="text-link" href={"tel:" + dial}>
            {studio.phone}
          </a>
          <a className="text-link break-all" href={"mailto:" + studio.email}>
            {studio.email}
          </a>
          <Link
            href="/directory"
            prefetch={false}
            className="font-bold mt-4 flex items-center gap-2 hover:text-clay"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15L22 22" />
            </svg>
            Search site directory
          </Link>
        </div>
        {columns.map(c => {
          const links = (<ul>
              {c.links.map(([name, href]) => (
                <li key={href}>
                  <Link
                    prefetch={false}
                    href={href}
                    className="inline-flex items-center min-h-11 sm:min-h-9 hover:translate-x-1 hover:text-clay transition duration-300"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>);
          return <div key={c.name} className="col-span-2 sm:col-span-1">
            <details className="border-t border-line sm:hidden">
              <summary className="flex min-h-12 items-center justify-between font-semibold">{c.name}<span aria-hidden="true">+</span></summary>
              {links}
            </details>
            <div className="hidden sm:block"><h2 className="eyebrow text-clay mb-4">{c.name}</h2>{links}</div>
          </div>;
        })}
      </div>
      <div className="flex items-center justify-between flex-wrap gap-5 border-t border-line py-7 text-xs">
        <p>
          © {new Date().getFullYear()} {fullName}
        </p>
        <Link prefetch={false} href="/site-information" className="text-link">
          Privacy & site information
        </Link>
        <label className="film-preference inline-flex min-h-12 cursor-pointer items-center gap-2">
            <input id="pause-home-film" type="checkbox" className="size-4 accent-ink" />
            Pause background film
        </label>
        <a href="#top" className="flex gap-2 py-3 hover:text-clay">
          Back to top <Arrow className="size-4 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
