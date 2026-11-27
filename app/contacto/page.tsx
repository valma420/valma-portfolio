import type { Metadata } from "next";
import { ContactPage } from "@/components/portfolio/contact-page";

export const metadata: Metadata = {
  title: "Contacto — VALMA",
  description: "Contactá a Valentina Massó para conversar sobre tu proyecto de diseño.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
