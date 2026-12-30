import Image from "next/image";
import Link from "next/link";
import { expertiseGroups } from "@/content/studioEditorial";
import { sectorPath, servicePath } from "@/lib/paths";
import { Label } from "@/components/ui/Label";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { DesignComparison } from "./DesignComparison";

export function Heading({ label, title, accent }: { label: string; title: string; accent: string }) {
  return <><Label>{label}</Label><h2 className="display mt-5 mb-6">{title} <em className="text-clay">{accent}</em></h2></>;
}

function StudyLink({ href, children }: { href: string; children: string }) {
  return <Link href={href} className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
    <span className="border-b border-current/40 group-hover:border-current transition-colors">{children}</span>
    <Arrow className="size-4 -rotate-45 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
  </Link>;
}

function Illustration({ asset, alt, caption }: { asset: string; alt: string; caption: string }) {
  return <figure><div className="study-picture relative aspect-[1.5] overflow-hidden rounded-2xl">
    <Image fill src={"/images/studio/courtyard-" + asset + ".webp"} alt={alt} sizes="(min-width:1867px) 1000px, (min-width:1024px) 54vw, 90vw" className="object-cover" />
  </div><figcaption className="study-caption">{caption}</figcaption></figure>;
}

export function StudioStory() {
  return <>
    <Reveal className="study-row">
      <Illustration asset="sketch" alt="Pencil perspective of the shaded veranda, terracotta fins and mature courtyard tree" caption="01 / Courtyard study · First sketch" />
      <div><Heading label="Our approach" title="It starts with" accent="the site." />
        <p>Where does the afternoon sun fall? Which trees should stay? How will people arrive during the monsoon?</p>
        <p>We begin with the way a place is used. Early sketches let us compare entrances, light and privacy before we settle on a plan.</p>
        <StudyLink href="/approach">Explore our approach</StudyLink>
      </div>
    </Reveal>
    <Reveal className="study-row study-reverse">
      <div><Heading label="The design team" title="Around one" accent="table." />
        <p>A column can change a room. A beam can change its ceiling. We review structure, interiors and services on the same drawings.</p>
        <div className="mt-7 border-b border-line">
          {expertiseGroups.map(([title, body, services]) => <details name="studio-disciplines" key={title} className="studio-detail">
            <summary>{title}<span aria-hidden="true">+</span></summary>
            <div className="pb-5"><p>{body}</p><div className="mt-2 flex flex-wrap gap-x-4">
              {services.map(service => <Link key={service} href={servicePath(service)} className="text-link min-h-11 text-sm">{service}</Link>)}
            </div></div>
          </details>)}
        </div>
      </div>
      <Illustration asset="model" alt="Illustrative scale model with miniature terracotta fins, stone columns and a tree, beside a scale ruler" caption="02 / Courtyard study · Working model" />
    </Reveal>
    <Reveal className="study-row">
      <Illustration asset="visualisation" alt="Courtyard perspective with terracotta screens above the shaded perimeter walk" caption="03 / Courtyard study · Material and light" />
      <div><Heading label="The visualisation" title="A view from" accent="the veranda." />
        <p>The model shows where the veranda sits. The perspective lets us look back from the courtyard and read the depth of the shaded threshold beneath the upper screen.</p>
      </div>
    </Reveal>
    <Reveal className="study-row">
      <DesignComparison />
      <div><Heading label="Design details" title="Light, shade" accent="and privacy." />
        <p>The fins screen the upper rooms from the street. Beneath them, a sheltered walk opens onto the courtyard and its existing tree.</p>
        <p>These decisions shape both the appearance of the building and the experience of moving through it. We consider the position of openings, the depth of shadows and the relationship between indoor and outdoor spaces.</p>
        <div className="flex flex-wrap gap-x-6">
          <StudyLink href="/projects">Explore project studies</StudyLink>
          <StudyLink href={sectorPath("Housing")}>Housing</StudyLink>
        </div>
      </div>
    </Reveal>
  </>;
}
