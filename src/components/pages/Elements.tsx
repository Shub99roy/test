import previews from "@/content/previews.json";
import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/ui/Arrow";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { projectPath } from "@/lib/paths";
import type { Study } from "@/content/catalog";

export function More({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="group text-link text-sm min-h-11 font-bold"
    >
      {children}
      <Arrow className="size-4 flex-none transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
export function Picture({
  study,
  large = false,
  sizes,
}: {
  study: Study;
  large?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={
         "study-image relative overflow-hidden bg-neutral-100 " +
        (large ? "aspect-[1.12] md:aspect-[2.18]" : "aspect-[1.36]")
      }
    >
      <Image
        fill
        priority={large}
        placeholder="blur"
        blurDataURL={previews[study.image as keyof typeof previews]}
        sizes={sizes ?? (large ? "90vw" : "(max-width:767px) 90vw, 46vw")}
        quality={86}
        src={study.image}
        alt={study.alt}
        className="object-cover transition-transform ease-draw duration-700 motion-safe:group-hover:scale-[1.035]"
        style={{ objectPosition: study.position }}
      />
    </div>
  );
}
export function StudyCard({ study, sizes }: { study: Study; sizes?: string }) {
  return (
    <Link
      href={projectPath(study.title)}
      prefetch={false}
      className="group block"
    >
      <Picture study={study} sizes={sizes} />
      <div className="flex gap-2 sm:gap-4 items-center justify-between pt-5">
        <div>
          <p className="eyebrow text-clay">{study.sector} · Concept</p>
          <h3 className="subhead mt-2 transition-colors group-hover:text-clay">{study.title}</h3>
        </div>
        <Arrow className="size-6 shrink-0 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
      </div>
    </Link>
  );
}
export function TextRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="border-t border-line grid md:grid-cols-[2fr_3fr] gap-4 md:gap-14 py-9 lg:py-14">
      <h2 className="subhead max-w-[23ch]">{title}</h2>
      <div className="copy">{children}</div>
    </Reveal>
  );
}
export function Callout({
  sector,
  service,
  study,
}: {
  sector?: string;
  service?: string;
  study?: string;
}) {
  return (
    <div className="my-16 md:my-24 flex flex-wrap gap-7 items-center justify-between border-y border-line py-10 md:py-16">
      <div>
        <Label>Consultation</Label>
        <h2 className="display mt-5">
          Tell us about <em className="text-clay">your site.</em>
        </h2>
      </div>
      <div className="flex flex-col items-start gap-2">
        <StartProject
          interest={{
            ...(sector ? { sector } : {}),
            ...(service ? { service } : {}),
            ...(study ? { study } : {}),
          }}
          className="action-solid"
        >
          Discuss your project <Arrow className="size-5 -rotate-45" />
        </StartProject>
        <More href="/contact">Contact the studio</More>
      </div>
    </div>
  );
}
export function NextEntry({
  group,
  href,
  title,
}: {
  group: string;
  href: string;
  title: string;
}) {
  return (
    <Link
      prefetch={false}
      href={href}
      className="group flex items-center justify-between gap-5 mt-16 border-t border-line pt-10 hover:text-clay transition-colors"
    >
      <div>
        <p className="eyebrow text-clay mb-5">Next {group}</p>
        <span className="display max-sm:text-[clamp(1.95rem,9vw,2.6rem)]!">
          {title}
        </span>
      </div>
      <Arrow className="size-7 md:size-16 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
    </Link>
  );
}
