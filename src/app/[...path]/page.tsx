import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, pageAt } from "@/content/catalog";
import { Site } from "@/components/layout/Site";
import { studio } from "@/content/practice";
import { origin } from "@/lib/site";

type Props = { params: Promise<{ path: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((page) => ({ path: page.path.slice(1).split("/") }));
}
async function resolve({ params }: Props) {
  const { path } = await params;
  return pageAt("/" + path.join("/")) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await resolve(props);
  const suffix =
    page.kind === "sector"
      ? " architecture"
      : page.kind === "project"
        ? " · Concept study"
        : "";
  const practiceName = page.path === "/studio" ? studio.name + " " + studio.designation : studio.name;
  const title = page.title + suffix + " | " + practiceName + ", Kolkata";
  const description = page.description;
  const images = origin ? [origin + page.image] : [];
  return {
    title,
    description,
    alternates: origin ? { canonical: origin + page.path } : undefined,
    openGraph: {
      title,
      description,
      type: page.kind === "article" ? "article" : "website",
      siteName: studio.name,
      locale: "en_IN",
      url: origin ? origin + page.path : undefined,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function Page(props: Props) {
  const page = await resolve(props);
  return <Site page={page} />;
}
