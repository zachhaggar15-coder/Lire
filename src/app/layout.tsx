import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import ServiceWorker from "@/components/ServiceWorker";
import IdentityController from "@/components/IdentityController";
import StorageWarning from "@/components/StorageWarning";
import ViewportHeightVar from "@/components/ViewportHeightVar";
import StorageMigrations from "@/components/StorageMigrations";
import RssPrefetch from "@/components/RssPrefetch";
import AppNavigationPolish from "@/components/AppNavigationPolish";
import ReadingMetricsObserver from "@/components/ReadingMetricsObserver";
import OfflineBanner from "@/components/OfflineBanner";
import ThemeController from "@/components/ThemeController";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { productionDomain } from "@/lib/config";

// Licensed local Latin WOFF2 files keep the same French/English glyphs,
// family weights, font variables and fallbacks without a build-time font CDN.
const ui = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "400 700",
  variable: "--font-ui",
  display: "swap",
});

const french = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-french",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const micro = localFont({
  src: [
    { path: "./fonts/space-mono-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/space-mono-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-micro",
  display: "swap",
});

const numeral = localFont({
  src: "./fonts/instrument-serif.woff2",
  weight: "400",
  variable: "--font-numeral",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

const SITE_ORIGIN = productionDomain();
const SITE_NAME = "Sorlio";
const SITE_DESCRIPTION = "Read short French texts, tap words you don't know, review them later.";

export const metadata: Metadata = {
  // Canonical origin for every relative URL Next resolves in metadata —
  // Open Graph, canonical links, and social images all hang off this.
  // Driven by NEXT_PUBLIC_PRODUCTION_DOMAIN so a preview deployment can
  // declare itself rather than claiming to be production.
  metadataBase: new URL(SITE_ORIGIN),
  title: "Sorlio - French Reader",
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Sorlio - French Reader",
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_GB",
    images: [{ url: "/icon-512.png", width: 512, height: 512, alt: "Sorlio" }],
  },
  twitter: {
    card: "summary",
    title: "Sorlio - French Reader",
    description: SITE_DESCRIPTION,
    images: ["/icon-512.png"],
  },
  verification: {
    google: [
      "u197HJazPk2IJD1yT_A3U5j8NaQeee81Qzsy0L-4E_E",
      "W_cXUFCxm-jIs-_khC6W-3zDO7EmXez-1_OzLdDa63c",
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Sorlio",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFBF5",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: THEME_INIT_SCRIPT sets data-theme on <html>
    // before React hydrates, which would otherwise be reported as a mismatch.
    <html
      lang="en"
      className={`${ui.variable} ${french.variable} ${micro.variable} ${numeral.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <div className="mx-auto flex max-w-md flex-col bg-cream" style={{ minHeight: "var(--vvh, 100dvh)" }}>
          <main className="flex-1 pb-[calc(6rem+var(--safe-bottom))]">{children}</main>
          <BottomNav />
        </div>
        <ThemeController />
        <ServiceWorker />
        <IdentityController />
        <ReadingMetricsObserver />
        <StorageWarning />
        <ViewportHeightVar />
        <AppNavigationPolish />
        <StorageMigrations />
        <RssPrefetch />
        <OfflineBanner />
      </body>
    </html>
  );
}
