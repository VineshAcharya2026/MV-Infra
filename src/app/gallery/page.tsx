import type { Metadata } from "next";
import { company } from "@/data/company";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Project gallery — ${company.name}.`,
};

export default function GalleryPage() {
  return <GalleryClient />;
}
