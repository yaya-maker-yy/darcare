"use client";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { useLocaleStore } from "@/lib/store/locale";
import { useEffect } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, dir } = useLocaleStore();

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [locale, dir]);

  return (
    <html lang={locale} dir={dir}>
      <head>
        <title>DarCare — دار كير | Home Healthcare</title>
        <meta name="description" content="Egypt's trusted home healthcare platform" />
        <link rel="icon" href="/logos/darcare-v2-rounded.svg" />
      </head>
      <body className={`${inter.variable} ${notoArabic.variable} antialiased bg-surface`}>
        {children}
      </body>
    </html>
  );
}
