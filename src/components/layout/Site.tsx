import { StructuredData } from "@/components/layout/StructuredData";
import { Hero } from "@/components/home/Hero";
import { Gallery } from "@/components/home/Gallery";
import { Practice } from "@/components/home/Practice";
import { Expertise } from "@/components/home/Expertise";
import { Sectors } from "@/components/home/Sectors";
import { Contact } from "@/components/home/Contact";
import { Content } from "@/components/pages/Content";
import { Journal } from "@/components/pages/Archives";
import type { Entry } from "@/content/catalog";
export function Site({ page }: { page?: Entry }) {
  return (
    <main key={page?.path ?? "/"} id="main" className="page-entry">
      <StructuredData page={page} />
      {page ? <Content page={page} /> : (
        <>
          <Hero />
          <div className="frame">
            <Practice />
            <Gallery />
            <Expertise />
            <Sectors />
            <Journal preview />
            <Contact />
          </div>
        </>
      )}
    </main>
  );
}
