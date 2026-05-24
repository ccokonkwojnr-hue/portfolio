import type { Metadata } from "next";
import "./globals.css";

/*
 * HOW TO USE THIS FILE
 * --------------------
 * 1. Put this file at:  app/layout.tsx  (replace existing if you have one)
 * 2. Put og-image.png at:  public/og-image.png
 * 3. Change YOUR_DOMAIN below to your real Vercel URL
 *    e.g. "https://christian-okonkwo.vercel.app"
 * 4. Deploy — that's it
 *
 * This controls what people see when they share your link on
 * LinkedIn, WhatsApp, Slack, Twitter, Discord, or iMessage.
 */

const SITE_URL = "https://YOUR_DOMAIN.vercel.app"; // ← Change this

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Christian Okonkwo — AI Product Builder & Developer",
  description:
    "Solo builder shipping fintech recovery tools, AI analysis products, and music-tech software end-to-end. 7+ products launched. 47+ verified music credits. Huddersfield, UK.",

  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Christian Okonkwo",
    title: "Christian Okonkwo — AI Product Builder & Developer",
    description:
      "Solo builder shipping fintech recovery tools, AI analysis products, and music-tech software end-to-end.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Christian Okonkwo — AI Product Builder",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Christian Okonkwo — AI Product Builder & Developer",
    description:
      "Shipping fintech, AI, and music-tech products end-to-end. 7+ products launched.",
    images: ["/og-image.png"],
  },

  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
