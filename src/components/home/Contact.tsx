import Link from "next/link";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import Image from "next/image";
import { studio, dial, directions, fullName } from "@/content/practice";
import { Label } from "@/components/ui/Label";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line py-16 lg:py-24 grid md:grid-cols-12 gap-10 items-center"
    >
      <Reveal className="md:col-span-7 lg:col-span-6 md:order-2">
        {!standalone && <Label>Contact</Label>}
        <h2 id="contact-title" className="display mt-5">
          {standalone ? (
            <>
              Kolkata <em className="text-clay">office</em>
            </>
          ) : (
            <>
              Let’s discuss <em className="text-clay">your project.</em>
            </>
          )}
        </h2>
        <p className="mt-4 text-base max-w-[43ch] leading-relaxed">
          Tell us where your site is, what you want to build and which services
          you need.
        </p>
        <StartProject className="action-solid mt-6">
          Request a consultation <Arrow className="size-5 -rotate-45" />
        </StartProject>
        {!standalone && <Link href="/contact" className="text-link ml-4 min-h-11 text-sm font-semibold">Contact the studio</Link>}
        <address className="not-italic mt-8 flex flex-col items-start gap-4">
          <a
            className="text-link font-semibold text-[clamp(1rem,1.5vw,1.7rem)]"
            href={"tel:" + dial}
          >
            {studio.phone}
            <Arrow className="size-4 -rotate-45" />
          </a>
          <a
            className="text-link font-semibold text-[clamp(.94rem,1.5vw,1.7rem)] break-all"
            href={"mailto:" + studio.email}
          >
            {studio.email}
            <Arrow className="size-4 shrink-0 -rotate-45" />
          </a>
          <p className="mt-5 leading-relaxed">
            <strong>{studio.name}</strong>
            <br />
            {studio.floor}, {studio.building}
            <br />
            {studio.street}, {studio.city} {studio.postalCode}
            <br />
            {studio.region}, India
          </p>
          <a
            className="group text-link font-bold text-sm min-h-11"
            target="_blank"
            rel="noopener noreferrer"
            href={directions}
          >
            Get directions{" "}
            <Arrow className="size-4 -rotate-45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </address>
      </Reveal>
      <div className="relative overflow-hidden aspect-[1.18] md:aspect-[.75] lg:aspect-[1.08] md:col-span-5">
        <Image
          fill
          src="/studio.webp"
          sizes="(min-width: 768px) 40vw, 90vw"
          className="object-cover object-[55%_32%] motion-safe:hover:scale-[1.028] transition-transform duration-700 ease-draw"
          alt={fullName + " entrance at Arrjavv Square"}
        />
      </div>
    </section>
  );
}
