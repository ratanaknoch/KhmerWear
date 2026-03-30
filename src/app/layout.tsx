import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KhmerWear – Khmer Traditional Costume Rental",
  description:
    "Discover and rent authentic Khmer traditional costumes for ceremonies, photoshoots, and cultural events. Experience Cambodia's rich heritage through stunning traditional attire.",
  keywords: ["Khmer costume", "traditional dress rental", "Cambodia heritage", "Angkor Wat", "Khmer culture"],
  openGraph: {
    title: "KhmerWear – Khmer Traditional Costume Rental",
    description: "Authentic Khmer traditional costumes for rent. Explore historical eras, try on virtually, and book online.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
