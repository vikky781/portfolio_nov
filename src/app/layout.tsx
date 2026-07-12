import type { Metadata } from "next";
import { inter, jetbrainsMono } from "@/lib/fonts";
import { CommandPalette } from "@/components/command-palette";
import { BootSequence } from "@/components/boot-sequence";
import { TimeWidget } from "@/components/time-widget";
import { ScrollBackground } from "@/components/scroll-background";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { GlobalMinecraftNodes } from "@/components/global-minecraft-nodes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikhyat Gupta — AI Systems Builder",
  description:
    "AI Systems Builder specializing in agentic workflows, RAG pipelines, and full-stack deployment. Second-year CS undergrad at IIIT Sri City shipping production-grade AI systems.",
  keywords: [
    "Vikhyat Gupta",
    "AI Engineer",
    "Agentic AI",
    "LangGraph",
    "RAG",
    "MCP",
    "Full-Stack Developer",
    "IIIT Sri City",
  ],
  authors: [{ name: "Vikhyat Gupta" }],
  creator: "Vikhyat Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Vikhyat Gupta — AI Systems Builder",
    description:
      "I build agentic AI systems that ship. Second-year CS undergrad with a bias toward action.",
    siteName: "Vikhyat Gupta",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikhyat Gupta — AI Systems Builder",
    description:
      "I build agentic AI systems that ship. Second-year CS undergrad with a bias toward action.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Vikhyat Gupta",
              jobTitle: "AI Systems Builder",
              email: "vikhyatg7@gmail.com",
              url: "https://vikhyatgupta.dev",
              sameAs: [
                "https://github.com/vikky781",
                "https://www.linkedin.com/in/vikhyat-gupta-iiits/",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "IIIT Sri City",
              },
              knowsAbout: [
                "Agentic AI",
                "LangGraph",
                "RAG",
                "Multi-agent systems",
                "FastAPI",
                "PyTorch",
                "MCP",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased relative">
        <ScrollProgress />
        <CustomCursor />
        <ScrollBackground />
        <GlobalMinecraftNodes />
        <BootSequence>
          {children}
          <CommandPalette />
          <TimeWidget />
        </BootSequence>
      </body>
    </html>
  );
}
