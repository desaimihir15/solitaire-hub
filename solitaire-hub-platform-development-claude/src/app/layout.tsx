import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Online Solitaire — Play Klondike, Spider, FreeCell & More | Solitaire Hub",
  description:
    "Play free online solitaire card games instantly in your browser. Klondike (Turn 1 & 3), Spider Solitaire (1, 2 & 4 suits), FreeCell, Pyramid, and more. No download, no sign-up required.",
  keywords: [
    "free online solitaire",
    "classic klondike solitaire",
    "spider solitaire",
    "freecell solitaire",
    "pyramid solitaire",
    "play solitaire online",
    "solitaire card game",
    "free card games",
    "solitaire hub",
  ],
  openGraph: {
    title: "Free Online Solitaire — Solitaire Hub",
    description:
      "Play Klondike, Spider, FreeCell, Pyramid and 8+ more solitaire games completely free. No download required.",
    url: "https://solitairehub.online",
    siteName: "Solitaire Hub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Solitaire — Solitaire Hub",
    description: "Play 12+ classic solitaire card games free in your browser.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://solitairehub.online" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
