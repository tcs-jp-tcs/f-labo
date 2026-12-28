import type { Metadata } from "next";
import CircuitsView from "@/components/site/CircuitsView";
import { altLinks } from "@/lib/altLinks";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1 circuit guide: track maps for every 2027 race",
  description: "Track maps, lap length, corner count, lap records and past winners for every circuit on the 2027 F1 calendar.",
  alternates: altLinks("/circuits", "/en/circuits", "en"),
};

export default CircuitsView;
