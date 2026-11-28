import type { Metadata, Viewport } from "next";
import { Manrope, Nunito } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Тайная шкатулка · Поздравление ко Дню матери",
  description:
    "Интерактивный семейный веб-квест с тёплыми воспоминаниями, мини-играми и поздравлением ко Дню матери.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FAF8F5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAF8F5] text-[#2F2A28] font-sans overflow-x-hidden selection:bg-[#F3C6C6]/50">
        {children}
      </body>
    </html>
  );
}
