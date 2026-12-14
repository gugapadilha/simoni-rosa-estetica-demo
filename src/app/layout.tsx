import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { BASE_PATH, SITE_ORIGIN } from "@/lib/site-config";
import { themeInitScript } from "@/lib/theme";

import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "../fonts/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const manrope = localFont({
  src: [{ path: "../fonts/manrope-latin-wght-normal.woff2", style: "normal", weight: "200 800" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

const title = "Dra. Simoni Rosa | Reabilitação Oral e Estética em Torres e Osório (prévia)";
const description =
  "Prévia não oficial do site da Dra. Simoni Rosa: rinomodelação estruturada, harmonização facial e do sorriso, bioestimuladores e odontologia em Torres e Osório.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  // Demo: keep it out of search engines (also sent as X-Robots-Tag on Vercel).
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    images: [{ url: `${BASE_PATH}/og.jpg`, width: 1200, height: 630, alt: "Mulher de perfil olhando o nariz num espelho de mão" }],
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: `${BASE_PATH}/icon.svg` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#171016" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme before React loads.
    <html lang="pt-BR" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Our own static string (lib/theme.ts), no user input. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
