import type { Metadata, Viewport } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Hibiscus Homemaker Swap 🌺 · Dunbogan",
  description:
    "A community swap of homemade treasures — jams, baked goods, herbs, plant cuttings and more. Sunday 21st June, 10am, Timbarra Estate Community Hall, Dunbogan. Bring 5, take 5.",
  openGraph: {
    title: "Hibiscus Homemaker Swap 🌺",
    description:
      "Bring 5 homemade items, lay them on the table, browse, connect, and take home 5 new things. Sunday 21st June · 10am · Timbarra Estate Community Hall, Dunbogan.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#87A878",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${nunito.variable}`}>{children}</body>
    </html>
  );
}
