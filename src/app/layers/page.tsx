import type { Metadata } from "next";
import { LayersApp } from "./_components/LayersApp";
import { lato, plexMono, sourceSans, stencil } from "./fonts";

export const metadata: Metadata = {
  title: "Layers — Kartikey Tripathi",
  description:
    "Kartikey Tripathi's career as a container image: every Dockerfile layer rolls the page back to the tools of that era.",
  robots: { index: false, follow: false },
};

export default function LayersPage() {
  return (
    <div
      className={`${stencil.variable} ${plexMono.variable} ${lato.variable} ${sourceSans.variable} select-text`}
    >
      <LayersApp />
    </div>
  );
}
