import type { Metadata } from "next";
import { personal, siteUrl } from "./data";

const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${personal.name}, ${personal.title}`,
};

/**
 * Search and link-preview tags for one page. Next.js replaces nested fields
 * such as openGraph instead of merging them, so each page needs the full set.
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const shareTitle = title
    ? `${title} | ${personal.name}`
    : `${personal.name} | ${personal.title}`;

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: new URL(path, siteUrl),
      siteName: personal.name,
      locale: "en_US",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      creator: "@ArpitKrSingh7",
      images: [shareImage],
    },
  };
}
