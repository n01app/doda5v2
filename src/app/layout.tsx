import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DODA5 — Ideas in Motion | Specialty Coffee & Co-working, Bucharest",
  description:
    "DODA5 is a specialty coffee shop and co-working space in the heart of Bucharest. Origin coffee, artisan pastries, and a beautifully designed space with a secret garden. Str. General Traian Doda 5.",
  keywords: [
    "DODA5",
    "specialty coffee",
    "co-working Bucharest",
    "cafenea specialitate",
    "origin coffee",
    "Ideas in Motion",
    "Traian Doda",
  ],
  openGraph: {
    title: "DODA5 — Ideas in Motion",
    description:
      "Specialty coffee & co-working in the heart of Bucharest. A galaxy in your glass.",
    url: "https://doda5v2.n01.app",
    siteName: "DODA5",
    locale: "ro_RO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased noise`}
      >
        {children}
      </body>
    </html>
  );
}
