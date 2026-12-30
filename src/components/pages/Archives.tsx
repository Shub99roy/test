import Image from "next/image";
import { ServiceGroup } from "./ServiceGroup";
import { Elevation } from "@/components/ui/Elevation";
import { journalImages } from "@/content/assets";
import Link from "next/link";
import { articles, readingMinutes } from "@/content/journal";
import { services, sectors } from "@/content/practice";
import { sectorStudies, studyNamed } from "@/content/catalog";
import { articlePath, sectorPath } from "@/lib/paths";
import { Arrow } from "@/components/ui/Arrow";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { More, Picture } from "./Elements";
export function Journal({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? "h3" : "h2";
  return (
    <section
      aria-label="Articles"
      className={preview ? "py-16 lg:py-24 border-t border-line" : ""}
    >
      {preview && (
        <>
          <Label>Reading room</Label>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5 mb-10">
            <h2 className="display">Studio journal</h2>
            <More href="/journal">All articles</More>
          </div>
        </>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
        {articles.slice(0, preview ? 3 : undefined).map((a, index) => (
          <Reveal key={a.title} className={!preview && index === 0 ? "sm:col-span-2 lg:col-span-3" : ""}>
            <Link
              href={articlePath(a.title)}
              prefetch={false}
              className={!preview && index === 0 ? "group grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-center" : "block group"}
            >
              {preview ? <Picture study={studyNamed(a.study)} /> : <Image {...journalImages[a.topic]} width={1440} height={960} sizes={index === 0 ? "60vw" : "(min-width:768px) 32vw, 90vw"} className="aspect-[1.55] w-full object-cover" />}
              <div>
              <p className="eyebrow text-clay mt-6">{a.topic}{!preview && " · " + readingMinutes(a) + " min read"}</p>
              <Heading className="subhead mt-3 group-hover:text-clay transition-colors">
                {a.title}
              </Heading>
              {!preview && <p className="mt-3 leading-relaxed">{a.intro}</p>}
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                Read article{" "}
                <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function SectorsIndex() {
  return (
    <div className="grid md:grid-cols-2 gap-x-9 gap-y-14">
      {sectors.map(([name, text]) => (
        <Reveal key={name}>
          <Link
            href={sectorPath(name)}
            prefetch={false}
            className="block group"
          >
            <Picture study={sectorStudies(name)[0]} />
            <div className="flex gap-4 items-center mt-6"><span className="sector-elevation w-16 shrink-0 text-clay"><Elevation sector={name} /></span>
              <h2 className="subhead grow">{name}</h2>
              <Arrow className="size-6 -rotate-45 transition-transform group-hover:rotate-0" />
            </div>
            <p className="leading-relaxed mt-3 max-w-[60ch]">{text}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function ExpertiseIndex() {
  return <>
    <ServiceGroup title="Architecture and interiors" items={services.slice(0, 3)} offset={0} />
    <ServiceGroup title="Structural disciplines" items={services.slice(3, 5)} offset={3} />
    <ServiceGroup title="Building services" items={services.slice(5)} offset={5} />
  </>;
}
