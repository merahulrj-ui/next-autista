import React from "react";
import type { Metadata } from "next";
import { TOURS } from "@/data/tours";
import TourDetailView from "@/components/views/TourDetailView";

const tour = TOURS.find((t) => t.slug === "forts-&-palaces-tour-package")!;

export const metadata: Metadata = {
  title: {
    absolute: "Forts & Palaces of Rajasthan Tour (10 Days) | India",
  },
  description:
    "10-day private chauffeur road tour visiting Delhi, Taj Mahal, Jaipur, Chittorgarh Fort, Udaipur lakes, and Jodhpur heritage palaces in full comfort.",
  alternates: {
    canonical: "https://www.autistaprivatoindia.it/forts-&-palaces-tour-package",
  },
  openGraph: {
    title: "Forts & Palaces of Rajasthan Tour (10 Days)",
    description:
      "10-day private chauffeur road tour visiting Delhi, Taj Mahal, Jaipur, Chittorgarh Fort, Udaipur lakes, and Jodhpur heritage palaces.",
    url: "https://www.autistaprivatoindia.it/forts-&-palaces-tour-package",
    images: [{ url: tour.image }],
  },
};

export default function FortsAndPalacesPage() {
  return <TourDetailView tour={tour} />;
}
