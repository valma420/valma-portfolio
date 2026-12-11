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

const portfolioTitle = "VALMA — Graphic Design Portfolio";
const portfolioDescription = "Valentina Massó’s graphic design portfolio.";
const shareCover = "/assets/share/valma-portfolio.png";
const shareCoverAlt = "Portfolio de VALMA sobre un fondo negro texturado.";

export const metadata: Metadata = {
  metadataBase: new URL("https://valmagraphic.com"),
  title: portfolioTitle,
  description: portfolioDescription,
  openGraph: {
    type: "website",
    siteName: "VALMA",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [{ url: shareCover, width: 1200, height: 630, alt: shareCoverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [{ url: shareCover, alt: shareCoverAlt }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${firaCode.variable} ${mobileCoverFont.variable}`}><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
