import type { Metadata } from "next";
import { Cinzel_Decorative, Cinzel, IM_Fell_English, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const imFellEnglish = IM_Fell_English({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yourportfolio.com"),
  title: "Kiran Kumar S — Jack of All, Master of None",
  description:
    "Freelance developer & designer crafting exceptional digital experiences. React, Next.js, TypeScript, Three.js, and more.",
  keywords: [
    "freelance developer",
    "web developer",
    "portfolio",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "GSAP",
  ],
  openGraph: {
    title: "Kiran Kumar S — Jack of All, Master of None",
    description:
      "Freelance developer & designer crafting exceptional digital experiences.",
    type: "website",
    locale: "en_US",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiran Kumar S — Jack of All, Master of None",
    description:
      "Freelance developer & designer crafting exceptional digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cinzel.variable} ${imFellEnglish.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
