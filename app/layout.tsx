import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Kinesiología en Villa Urquiza | OSDE 210/310/410/510 | Kinesiología Urquiza",
  description:
    "Kinesiología en Villa Urquiza con cobertura directa OSDE. RPG, rehabilitación vestibular, drenaje linfático, fisioterapia y más. Turnos L a V de 8 a 20 hs. Consultá por WhatsApp.",
  keywords: [
    "kinesiología villa urquiza",
    "kinesiologo villa urquiza",
    "rehabilitacion villa urquiza",
    "OSDE kinesiologia",
    "RPG villa urquiza",
    "drenaje linfatico villa urquiza",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
