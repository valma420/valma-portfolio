import type { Metadata } from "next";
import { Fira_Code, Inter } from "next/font/google";
import { LanguageProvider } from "@/components/portfolio/language-provider";
import "./globals.css";

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

const mobileCoverFont = Inter({ subsets: ["latin"], variable: "--font-cover-mobile", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "VALMA — Graphic Design Portfolio",
  description: "Valentina Massó’s graphic design portfolio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${firaCode.variable} ${mobileCoverFont.variable}`}><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
