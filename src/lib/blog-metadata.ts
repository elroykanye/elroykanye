import type { Metadata } from "next";
import { siteConfig } from "./site";

export function blogListing(title: string, description: string, url: string): Metadata {
  const card = { title: `${title} | ${siteConfig.name}`, description };
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { ...card, type: "website", url, siteName: siteConfig.name },
    twitter: { ...card, card: "summary_large_image", creator: siteConfig.twitterHandle },
  };
}
