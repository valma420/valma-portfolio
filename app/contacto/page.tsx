import type { Metadata } from "next";
import { ContactPage } from "@/components/portfolio/contact-page";

export const metadata: Metadata = {
  title: "Contact — VALMA",
  description: "Contact Valentina Massó to discuss your design project.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
