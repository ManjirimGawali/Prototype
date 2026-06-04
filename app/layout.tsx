import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
// @ts-ignore: side-effect import for global CSS without explicit type declarations
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saffron — Luxury Indian Fine Dining",
  description:
    "Experience authentic Indian fine dining at its finest. Reserve your table and indulge in a culinary journey crafted by master chefs.",
  keywords:
    "luxury Indian dining, fine dining, Indian cuisine, Michelin star, premium restaurant",
  openGraph: {
    title: "Saffron — Luxury Indian Fine Dining",
    description: "Experience authentic Indian fine dining at its finest.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-inter bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
