import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Google_Sans_Code } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CursorColor } from "@/components/CursorColor";
import { SITE_URL } from "@/lib/site";

const googleSans = localFont({
  src: "../fonts/GoogleSansFlex-latin.woff2",
  variable: "--font-google-sans",
  weight: "400 700",
  display: "swap",
});

const googleSansCode = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-google-sans-code",
  display: "swap",
});

const title = "DevFest Caracas 2026 · GDG Caracas";
const description =
  "DevFest llega a Caracas el viernes 11 de diciembre de 2026: charlas y workshops de IA, Gemini, Google Cloud, Web y Mobile en la Escuela de Computación de la UCV. Evento gratuito e híbrido organizado por GDG Caracas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · DevFest Caracas 2026" },
  description,
  applicationName: "DevFest Caracas 2026",
  keywords: ["DevFest", "DevFest Caracas", "GDG Caracas", "Google Developer Groups", "UCV", "Gemini", "Venezuela"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: "/",
    siteName: "DevFest Caracas 2026",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "DevFest GDG Caracas 2026" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  icons: { icon: "/brand/gdg-logo.svg" },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#f0f0f0",
  width: "device-width",
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-VE" suppressHydrationWarning className={`${googleSans.variable} ${googleSansCode.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <CursorColor />
        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
