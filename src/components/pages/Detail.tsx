import Image from "next/image";
import { StudyGallery } from "./StudyGallery";
import { serviceImages, studySketch, journalImages } from "@/content/assets";
import { studies } from "@/content/studies";
import { sectors, services } from "@/content/practice";
import { articles, readingMinutes } from "@/content/journal";
import { observations, briefs, disciplines, serviceQuestions, sectorPlanning } from "@/content/design";
import {
  type Study,
  type Article,
  type Sector,
  type Service,
  sectorStudies,
  studyNamed,
} from "@/content/catalog";
import { articlePath, projectPath, servicePath, sectorPath } from "@/lib/paths";
import { Label } from "@/components/ui/Label";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { Arrow } from "@/components/ui/Arrow";
import {
  More,
  Picture,
  StudyCard,
  NextEntry,
  TextRow,
  Callout,
} from "./Elements";

export function StudyPage({ item, index }: { item: Study; index: number }) {
  const { question, idea, test } = observations[item.title];
  const previous = studies[(index + studies.length - 1) % studies.length];
  const next = studies[(index + 1) % studies.length];
  return (
    <>
      <StudyGallery title={item.title} views={[
        { src: item.image, alt: item.alt },
        studySketch(item),
        { src: "/images/studies" + item.image.replace(".webp", "-detail.webp"), alt: item.detail },
      ]} />
      <div className="grid md:grid-cols-[2fr_3fr] gap-10 md:gap-16 my-14 md:my-24">
        <div>
          <Label>Study details</Label>
          <div className="mt-6 flex flex-col items-start">
            <More href={sectorPath(item.sector)}>{item.sector}</More>
            <More href={servicePath(item.service)}>{item.service}</More>
            <StartProject
              className="action-solid mt-6"
              interest={{
                service: item.service,
                sector: item.sector,
                study: item.title,
              }}
            >
              Discuss a similar project <Arrow className="size-5 -rotate-45" />
            </StartProject>
          </div>
        </div>
        <div>
          <h2 className="display">{question}</h2>
          <p className="copy mt-7">{idea}</p>
          <p className="copy mt-5">{test}</p>
          <div className="mt-6">
            <More href="/projects">All project studies</More>
          </div>
        </div>
      </div>
      <TextRow title="Engineering coordination">{item.coordination}</TextRow>
      <TextRow title="Related studies">
        {studies.filter(s => s.title !== item.title && (s.sector === item.sector || s.service === item.service)).slice(0, 2).map(s =>
          <div key={s.title}><More href={projectPath(s.title)}>{s.title}</More></div>)}
      </TextRow>
      <More href={projectPath(previous.title)}>Previous study · {previous.title}</More>
      <NextEntry
        group="study"
        title={next.title}
        href={projectPath(next.title)}
      />
    </>
  );
}
export function ServicePage({ item, index }: { item: Service; index: number }) {
  const { study, question, example, bring, review, related } =
    disciplines[item.title];
  const next = services[(index + 1) % services.length].title;
  return (
    <>
      <figure className="mb-12">
        <Image {...serviceImages[item.title]} width={1440} height={960} priority sizes="90vw" className="w-full aspect-[1.5] md:aspect-[2.35] object-cover" />
        <figcaption className="study-caption">Illustrative design reference · {serviceImages[item.title].alt}</figcaption>
      </figure>
      <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center mb-14">
        <StudyCard study={studyNamed(study)} />
        <div>
          <Label>Design example</Label>
          <h2 className="display my-6">{question}</h2>
          <p className="copy">{example}</p>
        </div>
      </div>
      <TextRow title="What to bring">{bring}.</TextRow>
      <TextRow title="What we can review">
        <p>{review}.</p>
        <div className="mt-4">
          <More href={servicePath(related)}>Related service · {related}</More>
        </div>
      </TextRow>
      <TextRow title="Questions about this service">
        {serviceQuestions[item.title].map(([prompt, answer]) => <details key={prompt} className="studio-detail">
          <summary>{prompt}<span aria-hidden="true">+</span></summary><p className="pb-5">{answer}</p>
        </details>)}
      </TextRow>
      <Callout service={item.title} />
      <NextEntry group="service" title={next} href={servicePath(next)} />
    </>
  );
}
export function SectorPage({ item, index }: { item: Sector; index: number }) {
  const name = item[0],
    work = sectorStudies(name),
    { title, text, bring, related } = briefs[name];
  const planning = sectorPlanning[name];
  const next = sectors[(index + 1) % sectors.length][0];
  return (
    <>
      <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center mb-14">
        <StudyCard study={work[0]} />
        <div>
          <Label>Planning priorities</Label>
          <h2 className="display my-6">{title}</h2>
          <p className="copy">{text}</p>
        </div>
      </div>
      <figure className="mb-12">
        <Image src={studySketch(work[0]).src} alt={studySketch(work[0]).alt} width={1440} height={720} sizes="90vw" className="w-full aspect-[1.6] md:aspect-[2.4] object-contain bg-stone-50" />
        <figcaption className="study-caption">Concept drawing · {work[0].title}</figcaption>
      </figure>
      <TextRow title={planning.question}>{planning.priorities}</TextRow>
      <TextRow title="Engineering coordination">{planning.coordination}</TextRow>
      <TextRow title="Your starting brief">{bring}.</TextRow>
      <TextRow title="Relevant expertise">
        <div className="flex flex-col items-start">
          {[...new Set([...work.map((x) => x.service), related])].map((x) => (
            <More key={x} href={servicePath(x)}>
              {x}
            </More>
          ))}
          {work.slice(1).map((x) => (
            <More key={x.title} href={projectPath(x.title)}>
              Further study · {x.title}
            </More>
          ))}
        </div>
      </TextRow>
      <Callout sector={name} />
      <NextEntry group="sector" title={next} href={sectorPath(next)} />
    </>
  );
}
export function ArticlePage({ item, index }: { item: Article; index: number }) {
  const study = studyNamed(item.study),
    next = articles[(index + 1) % articles.length];
  return (
    <article>
      <p className="eyebrow text-clay mb-4">{item.topic} · {readingMinutes(item)} min read</p>
      <Image {...journalImages[item.topic]} width={1440} height={960} priority sizes="90vw" className="w-full aspect-[1.5] md:aspect-[2.35] object-cover" />
      <div className="grid lg:grid-cols-[1fr_2fr] gap-10 py-12 lg:py-20">
        <aside className="flex flex-col items-start lg:sticky top-32 self-start order-2 lg:order-1">
          <Label>Related reading</Label>
          <div className="h-4" />
          <div className="mb-5 w-full"><Picture study={study} /></div>
          <More href={projectPath(item.study)}>Study · {item.study}</More>
          <More href={servicePath(item.service)}>{item.service}</More>
          <More href={sectorPath(study.sector)}>{study.sector}</More>
        </aside>
        <div className="grid gap-11 lg:order-2">
          {item.sections.map(([title, body]) => (
            <section key={title}>
              <h2 className="subhead">{title}</h2>
              <p className="copy mt-4">{body}</p>
            </section>
          ))}
        </div>
      </div>
      <Callout service={item.service} />
      <NextEntry
        group="article"
        title={next.title}
        href={articlePath(next.title)}
      />
    </article>
  );
}
