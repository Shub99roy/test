import { More } from "@/components/pages/Elements";

export const metadata = { title: "Page not found | Chakrabarti Group" };

export default function Missing() {
  return (
    <main id="main" className="frame py-20 page-entry">
      <p className="eyebrow text-clay mt-24">404</p>
      <h1 className="display mt-5 mb-10">We can’t find that page.</h1>
      <div className="grid justify-items-start">
        <More href="/">Return home</More>
        <More href="/projects">Explore architectural studies</More>
        <More href="/contact">Contact the studio</More>
        <More href="/directory">Search the site</More>
      </div>
    </main>
  );
}
