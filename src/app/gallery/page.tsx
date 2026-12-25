import React from "react";
import type { Metadata } from "next";
import GalleryView from "@/components/views/GalleryView";
import { GALLERY_ITEMS } from "@/data/gallery";

export const metadata: Metadata = {
  title: {
    absolute: "India Travel Photo Gallery | Autista Privato India",
  },
  description:
    "Browse 32 curated photos from Rajasthan forts, Taj Mahal sunrises, Thar Desert safaris, Varanasi ghats, and our private chauffeur fleet across India.",
  alternates: {
    canonical: "https://www.indiawithdriver.com/gallery",
  },
  openGraph: {
    title: "India Travel Photo Gallery | Autista Privato India",
    description:
      "Explore curated travel sights, royal forts, desert dunes, and luxury chauffeur vehicles in India.",
    url: "https://www.indiawithdriver.com/gallery",
    siteName: "Autista Privato India",
    images: [
      {
        url: "https://www.indiawithdriver.com/images/tour/taj-mahal.webp",
        width: 1200,
        height: 800,
        alt: "Taj Mahal sunrise view with private driver in India",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function GalleryPage() {
  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Autista Privato India - Curated Travel Photo Gallery",
    description:
      "A photographic collection of iconic Indian monuments, Rajasthan fortresses, desert safaris, and luxury chauffeur fleet.",
    url: "https://www.indiawithdriver.com/gallery",
    publisher: {
      "@type": "Organization",
      name: "Autista Privato India",
      url: "https://www.indiawithdriver.com/",
      logo: "https://www.indiawithdriver.com/images/brand-logo.webp",
    },
    hasPart: GALLERY_ITEMS.slice(0, 12).map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.description,
      contentUrl: `https://www.indiawithdriver.com${item.image}`,
      thumbnail: `https://www.indiawithdriver.com${item.image}`,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.indiawithdriver.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Photo Gallery",
        item: "https://www.indiawithdriver.com/gallery",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GalleryView />
    </>
  );
}
