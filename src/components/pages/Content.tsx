import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { type Entry, hubs, routeGroup } from "@/content/catalog";
import { ExpertiseIndex, SectorsIndex, Journal } from "./Archives";
import { StudyPage, ServicePage, SectorPage, ArticlePage } from "./Detail";
import { ProjectGrid } from "./ProjectGrid";
import { StudioPage } from "@/components/studio/StudioPage";
import { StudioPages } from "./Studio";
import { Callout } from "./Elements";
const headlines: Record<string, [string, string]> = {
  "/projects": ["Selected", "architectural studies."],
  "/expertise": ["Design and engineering,", "working together."],
  "/sectors": ["Different places.", "Different ways of living."],
  "/contact": ["Let’s discuss", "your project."],
};

function Body({ page }: { page: Entry }) {
  switch (page.kind) {
    case "project":
      return <StudyPage {...page} />;
    case "sector":
      return <SectorPage {...page} />;
    case "service":
      return <ServicePage {...page} />;
    case "article":
      return <ArticlePage {...page} />;
  }
  switch (page.path) {
    case "/projects":
      return (
        <>
          <ProjectGrid />
          <Callout />
        </>
      );
    case "/sectors":
      return (
        <>
          <SectorsIndex />
          <Callout />
        </>
      );
    case "/expertise":
      return (
        <>
          <ExpertiseIndex />
          <Callout />
        </>
      );
    case "/journal":
      return <Journal />;
    default:
      return <StudioPages path={page.path} />;
  }
}
export function Content({ page }: { page: Entry }) {
  if (page.path === "/studio") return <StudioPage />;
  const parent = ("/" + routeGroup(page.path)) as keyof typeof hubs;
  const headline = headlines[page.path];
  return (
    <div className="frame pt-[112px] lg:pt-[145px] pb-20 lg:pb-28">
      <nav
        aria-label="Breadcrumb"
        className="eyebrow flex items-center gap-2 md:gap-3 flex-wrap"
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        {page.kind !== "hub" && (
          <>
            <Link href={parent} prefetch={false} className="hover:underline">
              {hubs[parent][0]}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page" className="text-clay">{page.title}</span>
      </nav>
      <Reveal
        className={
          "page-heading grid items-end gap-5 md:gap-10 mt-10 mb-10 lg:my-16 " +
          (page.kind === "article"
            ? "max-w-[78rem]"
            : "lg:grid-cols-[1.28fr_1fr]")
        }
      >
        <h1 className="font-serif font-[365] tracking-[-.05em] leading-[1.02] text-[clamp(2.55rem,6.3vw,6.5rem)] max-md:text-[clamp(2.5rem,10vw,3.625rem)] text-balance">
          {headline ? <>{headline[0]} <em className="text-clay">{headline[1]}</em></> : page.title}
        </h1>
        <div className="lg:pb-2">{page.kind === "project" && <p className="eyebrow text-clay mb-3">{page.item.sector} · Concept study</p>}<p className="copy">{page.description}</p></div>
      </Reveal>
      <Body page={page} />
    </div>
  );
}
