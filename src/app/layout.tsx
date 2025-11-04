import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Ganga Aarti from Boat | Kashi's Sacred Symphony",
  description:
    "Immerse yourself in the luminous Ganga Aarti from the comfort of a guided boat experience. Discover itineraries, rituals, and insider tips for an unforgettable evening on the river.",
  openGraph: {
    title: "Ganga Aarti from Boat",
    description:
      "Plan the ultimate boat experience for witnessing the Ganga Aarti in Varanasi with curated itineraries, tips, and cultural insights.",
    url: "https://agentic-e7d4de02.vercel.app",
    siteName: "Ganga Aarti from Boat",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Ganga Aarti viewed from a boat"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganga Aarti from Boat",
    description:
      "Everything you need to plan a soulful evening witnessing the Ganga Aarti from the river.",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80"
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-ganga-dusk text-ganga-mist">
        {children}
      </body>
    </html>
  );
}
