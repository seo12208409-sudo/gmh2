import type { Metadata } from "next";
import { Montserrat, Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "Gradient Media House — Creative & Growth Studio",
  description:
    "Ahmedabad's creative and growth studio — branding, video production, campaigns and digital marketing that make brands move.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${syne.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://gradientmediahouse.in" />
        <link rel="preconnect" href="https://gradientmediahouse.in" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://media.gradientmediahouse.in" />
      </head>
      <body>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <CustomCursor />
      </body>
    </html>
  );
}
