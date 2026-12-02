import type { Metadata } from "next";
import { homePath, t, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

const titles = {
  fr: "Oussema Bouchahwa · Développeur full-stack et monteur vidéo",
  en: "Oussema Bouchahwa · Full-stack developer & video editor",
};

export function pageMetadata(locale: Locale): Metadata {
  const title = titles[locale];
  const description = t(profile.hero.phrase, locale);
  const url = `${siteUrl}${homePath[locale] === "/" ? "/" : homePath[locale]}`;
  const ogImage = locale === "fr" ? "/opengraph-image" : "/en/opengraph-image";
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { fr: `${siteUrl}/`, en: `${siteUrl}/en`, "x-default": `${siteUrl}/` },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      locale: locale === "fr" ? "fr_TN" : "en_GB",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: { index: true, follow: true },
  };
}

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: t(profile.hero.role, locale),
    url: siteUrl,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: "Sfax", addressCountry: "TN" },
    sameAs: [profile.linkedin, profile.github],
  };
}
