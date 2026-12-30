import Image from "next/image";
import { studioImages } from "@/content/assets";
import { studio } from "@/content/practice";
import { questions, processSteps } from "@/content/studio";
import { pages, studyNamed } from "@/content/catalog";
import { articlePath, projectPath } from "@/lib/paths";
import { Contact } from "@/components/home/Contact";
import { Directory } from "./Directory";
import { Callout, More, TextRow } from "./Elements";
function Media() {
  const scenes = [
    "Institutional facade",
    "Hotel interior",
    "Street frontage",
    "Residential towers",
  ] as const;
  return (
    <>
      <video
        controls
        playsInline
        preload="none"
        aria-label="Silent architectural concept film, described in the scene list below"
        poster="/opening.webp"
        src="/architecture.mp4"
        className="bg-ink aspect-video w-full"
      />
      <p className="mt-4 mb-12 text-sm">
        24 seconds · Silent film · Concept visualisations
      </p>
      <h2 className="display mb-9">In the film</h2>
      {scenes.map((title, i) => (
        <TextRow
          key={title}
          title={"00:" + String(i * 6).padStart(2, "0") + "  /  " + title}
        >
          <Image src={studyNamed(title).image} alt={studyNamed(title).alt} width={640} height={280} className="mb-4 w-full aspect-[2.3] object-cover" sizes="(min-width:768px) 43vw, 90vw" />
          <p>{studyNamed(title).alt}.</p>
          <More href={projectPath(title)}>View study</More>
        </TextRow>
      ))}
      <More href="/journal">Read the studio journal</More>
    </>
  );
}
export function StudioPages({ path }: { path: string }) {
  switch (path) {
    case "/approach":
      return (
        <>
          <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-16">
            <figure className="lg:sticky lg:top-28"><Image {...studioImages.model} width={1200} height={800} sizes="(min-width:1024px) 44vw, 90vw" /><figcaption className="study-caption">Courtyard study · Working model</figcaption></figure>
            <div>{processSteps.map(([title, body], i) => <details name="process" key={title} className="studio-detail" open={i === 0}>
              <summary>{title}<span aria-hidden="true">+</span></summary><p className="copy pb-5">{body}</p>
            </details>)}</div>
          </div>
          <More href="/questions">Frequently asked questions</More>
          <Callout />
        </>
      );
    case "/questions":
      return (
        <>
          {[["Starting a brief", 0, 2], ["Scope and timing", 2, 4], ["Studies and visits", 4, 6]].map(([topic, first, last]) => <section key={topic} className="mb-10">
            <h2 className="eyebrow text-clay mb-5">{topic}</h2>
            {questions.slice(Number(first), Number(last)).map(([q, a]) => (
            <details key={q} className="group border-t border-line py-6">
              <summary className="subhead list-none flex justify-between gap-5 hover:text-clay transition-colors">
                {q}
                <span
                  aria-hidden="true"
                  className="group-open:rotate-45 transition-transform"
                >
                  +
                </span>
              </summary>
              <p className="copy mt-6">{a}</p>
            </details>
          ))}</section>)}
          <More href="/expertise">Explore the disciplines</More>
          <Callout />
        </>
      );
    case "/media":
      return <Media />;
    case "/contact":
      return (
        <>
          <Contact standalone />
          <TextRow title="What to bring"><p>A marked-up plan, a few site photographs and a short list of priorities are enough to begin. If you have a date or budget in mind, include it in your enquiry.</p><More href={articlePath("What to bring to your first meeting with an architect")}>Read the first-meeting guide</More></TextRow>
          <TextRow title="Before your visit">
            <p>
              Call or email to agree a time. Include the site location, what you
              hope to build and any drawings you already have. An enquiry starts
              a conversation. The studio will need to confirm a meeting
              separately.
            </p>
            <More href="/questions">Read common questions</More>
          </TextRow>
        </>
      );
    case "/careers":
      return (
        <>
          <Image {...studioImages.collaboration} width={1440} height={720} sizes="90vw" className="w-full aspect-[2] object-cover mb-8" />
          <p className="study-caption">Illustrative studio environment</p>
          <TextRow title="Introduce yourself">
            <p>
              For a speculative enquiry, tell us which discipline you work in,
              where you are based and when you would be available. Include a
              short CV and a link to a selection of work you have permission to
              share.
            </p>
            <p className="mt-4">
              For each example, identify your role and the part you designed or
              coordinated. Remove confidential client details. This page does
              not advertise a current vacancy.
            </p>
            <a
              className="action-solid mt-7"
              href={"mailto:" + studio.email + "?subject=Career%20enquiry"}
            >
              Email the studio
            </a>
          </TextRow>
          <More href="/studio">About the practice</More>
        </>
      );
    case "/site-information":
      return (
        <>
          <TextRow title="Images and project studies">
            The office entrance photograph shows our Kolkata address. The other
            architectural images, pencil perspectives and film use AI-generated concept
            visualisations. They illustrate design ideas and do not document
            completed commissions.
          </TextRow>
          <TextRow title="Enquiries and privacy">
            The form keeps your draft in memory while this website is open. Reloading the page clears it. The form has no submission database. Send
            the message from your email application to share it with the studio.
            Avoid including sensitive records in your initial enquiry.
          </TextRow>
          <TextRow title="Website and external links">
            This site serves its own images, video and fonts. The hosting
            provider may process requests in its server logs. Directions open
            Google Maps, which operates under its own privacy terms.
          </TextRow>
          <TextRow title="Using the journal">
            The studies and articles discuss general design considerations.
            Project decisions require a review of your own site, brief and
            drawings. Please contact the studio for project advice or questions
            about content.
          </TextRow>
          <More href="/contact">Contact details</More>
        </>
      );
    case "/directory":
      return (
        <Directory
          entries={[
            {
              title: "Home",
              path: "/",
              group: "Studio & pages",
              keywords: "Kolkata",
            },
            ...pages
              .filter((p) => p.path !== path)
              .map((p) => ({
                path: p.path,
                title: p.title,
                group: {
                  hub: "Studio & pages",
                  project: "Concept studies",
                  service: "Expertise",
                  sector: "Sectors",
                  article: "Journal",
                }[p.kind],
                keywords:
                  p.description +
                  (p.kind === "project"
                    ? " " + p.item.sector + " " + p.item.service
                    : ""),
              })),
          ]}
        />
      );
    default:
      throw new Error("Missing page " + path);
  }
}
