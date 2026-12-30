import Image from "next/image";
import { Bridge } from "@/components/ui/Bridge";
import { InsideStudioLink, StudioLayout } from "./StudioLayout";

export function Practice() {
  return (
    <StudioLayout>
      <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
        <p className="studio-enter mb-5 flex items-center gap-4 text-xs font-semibold tracking-[.18em] uppercase lg:mb-7">
          <span aria-hidden="true" className="h-px w-9 bg-clay" /> The studio
        </p>
        <h2 className="studio-title font-serif font-[370] tracking-[-.045em]" id="practice-title">
          <span className="studio-enter block">One team, from </span>
          <span className="studio-enter block">the first sketch to </span>
          <em className="studio-enter block font-[350] text-clay">the final detail.</em>
        </h2>
      </div>
      <figure className="studio-figure relative isolate aspect-[1.15] overflow-hidden rounded-[18px] sm:aspect-[1.55] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:rounded-[22px]">
        <div className="studio-photo absolute inset-0">
          <Image src="/images/studio/studio-collaboration.webp" fill
            sizes="(min-width: 1867px) 1020px, (min-width: 1024px) 55vw, 90vw"
            alt="Illustrative design study of three designers reviewing a courtyard model and floor plans at a sunlit studio table."
            className="object-cover object-center" />
        </div>
        <figcaption className="studio-caption studio-enter absolute inset-x-3 bottom-3 flex min-h-14 items-center justify-between gap-2 rounded-full px-4 text-xs font-semibold text-ink sm:inset-x-6 sm:bottom-6 sm:min-h-[72px] sm:px-7 sm:text-sm xl:min-h-20 xl:px-9 xl:text-base">
          <span><span className="hidden sm:inline">Design study — </span>Courtyard model</span>
          <Bridge />
        </figcaption>
      </figure>
      <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
        <p className="studio-enter studio-description max-w-[48ch] text-base leading-[1.7] lg:text-[clamp(17px,1.27vw,20px)]">
          At Chakrabarti Group, our architects, interior designers and engineers work together in Kolkata. We plan how a space will feel, how it will stand and how it will work every day.
        </p>
        <div className="studio-enter studio-action mt-5 lg:mt-7"><InsideStudioLink /></div>
      </div>
    </StudioLayout>
  );
}
