import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Tenun Cerita — Kerajinan Tenun Tangan Autentik",
  description:
    "Tenun Cerita menghidupkan kembali tradisi tenun ikat dari para pengrajin lokal — dipintal dan diwarnai dengan pewarna alami, satu demi satu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
