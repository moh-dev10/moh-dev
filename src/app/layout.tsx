import type { Metadata, Viewport } from "next";
import {
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Instrument_Serif,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";

import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import PageShell from "@/components/ui/PageShell";
import StructuredData from "@/components/seo/StructuredData";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://moh-dev.vercel.app");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F8" },
    { media: "(prefers-color-scheme: dark)", color: "#08090B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Moh Dev | Full-Stack Web Developer",
    template: "%s | Moh Dev",
  },
  description:
    "Portfolio of Moh Dev — Full-Stack Web Developer building modern websites, eCommerce platforms, and custom web applications with clean architecture and high conversion.",
  keywords: [
    "Moh Dev",
    "Mohamed Hadou",
    "Full-Stack Web Developer",
    "Web Developer Algeria",
    "Développeur Web",
    "مطور ويب",
    "React Developer",
    "Next.js",
    "TypeScript",
    "WordPress WooCommerce",
    "E-Commerce Solutions",
    "Tailwind CSS",
  ],
  authors: [{ name: "Mohamed Hadou (Moh Dev)", url: siteUrl }],
  creator: "Mohamed Hadou (Moh Dev)",
  publisher: "Moh Dev",
  applicationName: "Moh Dev Portfolio",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Moh Dev",
  },
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      en: "/?lang=en",
      fr: "/?lang=fr",
      ar: "/?lang=ar",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_DZ", "ar_DZ"],
    url: siteUrl,
    title: "Moh Dev | Full-Stack Web Developer",
    description:
      "Portfolio of Moh Dev — Full-Stack Web Developer building modern websites, eCommerce platforms, and custom web solutions.",
    siteName: "Moh Dev",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Moh Dev — Full-Stack Web Developer Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moh Dev | Full-Stack Web Developer",
    description:
      "Portfolio of Moh Dev — Full-Stack Web Developer building modern websites, eCommerce platforms, and custom web solutions.",
    images: ["/og-image.jpg"],
    creator: "@mohdev10",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const themeAndLanguageBootstrapScript = `(function(){try{var t=localStorage.getItem('portfolio_theme');if(t!=='light'&&t!=='dark'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';}var r=document.documentElement;r.setAttribute('data-theme',t);r.classList.remove('dark','light');r.classList.add(t);r.style.colorScheme=t;var l=localStorage.getItem('portfolio_lang');if(l==='ar'||l==='fr'||l==='en'){r.lang=l;r.dir=l==='ar'?'rtl':'ltr';}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetBrainsMono.variable} ${instrumentSerif.variable} ${ibmPlexSansArabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <script
          dangerouslySetInnerHTML={{ __html: themeAndLanguageBootstrapScript }}
        />
        <StructuredData />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <PageShell>{children}</PageShell>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}