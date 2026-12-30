import Link from "next/link";
import Image from "next/image";
import { servicePath } from "@/lib/paths";
import { StartProject } from "@/components/enquiry/ProjectBrief";
import { Arrow } from "@/components/ui/Arrow";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/practice";

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="grid md:grid-cols-12 gap-9 border-y border-line py-16 lg:py-24"
    >
      <div className="md:col-span-5">
        <div className="sticky top-28 lg:pr-[3vw]">
          <Label>Services</Label>
          <h2 className="display mt-5" id="expertise-title">
            Our expertise
          </h2>
          <Link href="/expertise" className="text-link mt-3 min-h-11 text-sm font-bold">Explore all services <Arrow className="size-4" /></Link>
          <div className="relative mt-6 md:mt-10 overflow-hidden h-[clamp(15rem,40svh,36rem)]">
            <Image
              src="/lobby.webp"
              alt="Staircase and timber screen in a hotel interior concept"
              fill
              sizes="(min-width:768px) 1100px, 850px"
              quality={86}
              className="object-cover object-[18%_center]"
            />
          </div>
        </div>
      </div>
      <Reveal className="md:col-span-7">
        {services.map(({ title, text }, index) => (
          <details
            key={title}
            className="group border-b border-line first:border-t"
            name="service"
          >
            <summary className="flex items-center gap-4 sm:gap-7 py-5 md:py-6 list-none transition-colors hover:text-clay group-open:text-clay">
              <span
                aria-hidden="true"
                className="text-xs tabular-nums font-semibold"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[clamp(1.45rem,2.4vw,2.85rem)] leading-tight tracking-[-.03em] pt-1 transition-transform duration-300 group-hover:translate-x-1">
                {title}
              </span>
              <span
                className="relative ml-auto size-[18px] flex-none transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              >
                <span className="absolute top-1/2 w-full h-[1.5px] bg-current" />
                <span className="absolute left-1/2 w-[1.5px] h-full bg-current" />
              </span>
            </summary>
            <p className="pl-8 sm:pl-11 max-w-[60ch] leading-relaxed pb-7 pr-3">
              {text}
            </p>
            <Link
              href={servicePath(title)}
              className="text-link font-bold text-sm ml-8 sm:ml-11 min-h-10 mb-3"
            >
              Service details <Arrow className="size-4" />
            </Link>
            <StartProject
              interest={{ service: title }}
              className="text-link font-bold text-sm mb-6 ml-8 sm:ml-11 min-h-10"
            >
              Enquire about this service <Arrow className="size-4 -rotate-45" />
            </StartProject>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
