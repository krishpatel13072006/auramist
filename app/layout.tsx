import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import "../styles/hero.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "AuraMist | Premium Fragrance",
  description: "Experience the future of fragrance — personalized, enduring, evocative.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} font-sans antialiased bg-[#050505] text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
