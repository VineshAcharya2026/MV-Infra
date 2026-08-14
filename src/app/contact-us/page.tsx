import type { Metadata } from "next";
import { company } from "@/data/company";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.name} for waterproofing and infrastructure solutions.`,
};

export default function ContactPage() {
  return <ContactClient />;
}
