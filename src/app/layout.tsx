import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectBrief } from "@/components/enquiry/ProjectBrief";
import type { Metadata } from "next";
import { studio } from "@/content/practice";
import { origin, title, description } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: origin ? new URL(origin) : null,
  alternates: origin ? { canonical: "/" } : undefined,
  robots: { index: !!origin, follow: true },
  openGraph: {
    type: "website",
    title,
    description,
    url: origin,
    siteName: studio.name,
    locale: "en_IN",
    images: origin
      ? [
          {
            url: "/studio.webp",
            width: 960,
            height: 1280,
            alt: studio.name + " office in Kolkata",
          },
        ]
      : [],
  },
  twitter: { card: "summary", title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-2 focus:left-2 focus:p-3 focus:bg-white">Skip to content</a>
        <ProjectBrief>
          <Header />
          {children}
          <Footer />
        </ProjectBrief>
      </body>
    </html>
  );
}
