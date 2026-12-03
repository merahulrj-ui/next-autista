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
    canonical: "https://www.autistaprivatoindia.it/gallery",
  },
  openGraph: {
    title: "India Travel Photo Gallery | Autista Privato India",
    description:
      "Explore curated travel sights, royal forts, desert dunes, and luxury chauffeur vehicles in India.",
    url: "https://www.autistaprivatoindia.it/gallery",
    siteName: "Autista Privato India",
    images: [
      {
        url: "https://www.autistaprivatoindia.it/images/tour/taj-mahal.webp",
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
    url: "https://www.autistaprivatoindia.it/gallery",
    publisher: {
      "@type": "Organization",
      name: "Autista Privato India",
      url: "https://www.autistaprivatoindia.it/",
      logo: "https://www.autistaprivatoindia.it/images/brand-logo.webp",
    },
    hasPart: GALLERY_ITEMS.slice(0, 12).map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.description,
      contentUrl: `https://www.autistaprivatoindia.it${item.image}`,
      thumbnail: `https://www.autistaprivatoindia.it${item.image}`,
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
        item: "https://www.autistaprivatoindia.it/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Photo Gallery",
        item: "https://www.autistaprivatoindia.it/gallery",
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
