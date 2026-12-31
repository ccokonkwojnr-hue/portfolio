import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://christianokonkwojnr.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Christian Okonkwo — AI Product Builder & Developer",
  description:
    "AI product builder and music-domain expert shipping fintech recovery tools, AI analysis products, and music-tech software end-to-end. 8+ products launched. 51 verified music credits. Based in Nigeria, working remotely with UK and global teams.",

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
      "Shipping fintech, AI, and music-tech products end-to-end. 8+ products launched. 51 verified music credits.",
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
