import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Michel Soro | Entrepreneur Tech & Fondateur IA",
  description: "Entrepreneur tech passionné par l'IA et l'automatisation. Fondateur de KOROSENAIL, HIBIKI Agency et Menuscan.",
  keywords: ["Michel Soro", "Entrepreneur Tech", "IA", "Intelligence Artificielle", "Automatisation", "Startups Afrique"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased selection:bg-tech-blue/30 selection:text-white`}
    >
      <body className="min-h-full bg-deep-black text-slate-50 selection:bg-tech-blue/30 overflow-x-hidden">
        <div className="fixed inset-0 bg-mesh -z-10 pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
