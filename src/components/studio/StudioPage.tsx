import Link from "next/link";
﻿import Image from "next/image";
import { studio, fullName, dial, directions } from "@/content/practice";
import { stages, principles } from "@/content/studioEditorial";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { Reveal } from "@/components/ui/Reveal";
import { Label } from "@/components/ui/Label";
import { Heading, StudioStory } from "./StudioStory";
import { StudioConsultation } from "./StudioConsultation";

export function StudioPage() {
  return <article className="studio-page frame pt-[112px] md:pt-36 pb-16 lg:pb-24">
    <header className="grid items-center gap-5 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div><Label>Kolkata, India</Label>
        <h1 className="mt-5 font-serif font-[370] leading-[1.03] tracking-[-.045em] text-[clamp(2.75rem,6.4vw,6.25rem)]">Inside our <em className="text-clay">studio.</em></h1>
      </div>
      <p className="max-w-[50ch] leading-relaxed md:text-xl lg:border-l lg:border-line lg:py-3 lg:pl-12">At Chakrabarti Group, architects, interior designers and engineers work together from the first site plan to the details of each room.</p>
    </header>
    <figure className="study-picture relative mt-8 aspect-[1.1] overflow-hidden rounded-[20px] md:mt-12 md:aspect-[1.7] lg:aspect-[2.15]">
      <div className="studio-panorama absolute inset-0">
        <Image fill priority src="/images/studio/studio-collaboration.webp" alt="Illustrative studio scene with designers gathered around plans and an architectural model" sizes="(min-width:1867px) 1680px, 90vw" className="object-cover object-[50%_42%]" />
      </div>
      <figcaption className="studio-caption absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-semibold md:bottom-6 md:left-6">Concept visualisation / Design studio</figcaption>
    </figure>
    <StudioStory />
    <Reveal className="study-row study-reverse border-t border-line pt-12 md:pt-20">
      <div><Heading label="How we work" title="From an idea to a" accent="considered design." />
        <p>Every project begins with a conversation. Each stage helps define the next decision, bringing architecture, interiors and engineering together.</p></div>
      <div className="border-b border-line">{stages.map(([title, body], i) => <details className="studio-detail" name="studio-stages" open={i === 0} key={title}>
        <summary><small className="mr-4 font-serif text-2xl text-clay">0{i + 1}</small>{title}<span aria-hidden="true">+</span></summary>
        <p className="pb-5">{body}</p>
      </details>)}</div>
    </Reveal>
    <Reveal className="study-block"><Heading label="Our philosophy" title="Thoughtful spaces." accent="Considered details." />
      <div className="mt-8 grid gap-7 md:grid-cols-3 md:gap-10">{principles.map(([title, body], i) => <div className="border-t border-line pt-4" key={title}>
        <span className="eyebrow text-clay">0{i + 1}</span><h3 className="subhead mt-3 mb-3">{title}</h3><p>{body}</p>
      </div>)}</div>
    </Reveal>
    <Reveal className="study-row">
      <div className="relative aspect-[1.35] overflow-hidden rounded-2xl"><Image src="/studio.webp" alt={fullName + " entrance at Arrjavv Square, Kolkata"} fill sizes="(min-width:1024px) 54vw, 90vw" className="object-cover object-[50%_34%]" /></div>
      <div><Heading label="Visit our studio" title="Based in" accent="Kolkata." />
        <p>Have a site, an existing plan or an idea you would like to explore? Contact our studio to arrange a conversation with the team.</p>
        <address className="my-5 not-italic leading-relaxed"><strong>{fullName}</strong><br />{studio.floor}, {studio.building}<br />{studio.street}, {studio.city} {studio.postalCode}<br />{studio.region}, India</address>
        <div className="grid justify-items-start text-sm font-semibold">
          <a className="text-link min-h-11" href={"tel:" + dial}>{studio.phone}</a>
          <a className="text-link min-h-11 break-all" href={"mailto:" + studio.email}>{studio.email}</a>
          <a className="text-link min-h-11" href={directions}>Get directions ↗</a>
          <StartProject className="text-link min-h-11">Request a consultation ↗</StartProject>
        </div>
      </div>
    </Reveal>
    <section className="study-block flex flex-wrap items-center justify-between gap-6 border-t border-line pt-14">
      <div><Heading label="Kolkata studio" title="Let’s talk about" accent="your site." />
        <p>Tell us where your project is, what you have in mind and how we can help.</p></div>
      <div className="grid justify-items-start gap-3"><StudioConsultation /><Link className="text-link text-sm min-h-11" href="/projects">Explore architectural studies</Link></div>
    </section>
  </article>;
}
