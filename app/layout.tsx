import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./refinements.css";
import "./content-colour.css";
import "./typography.css";
import "./editorial.css";
import "./transitions.css";
import "./monochrome.css";
import RevealObserver from "@/components/effects/RevealObserver";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import StratySupport from "@/components/support/StratySupport";
import StaticImage from "@/components/shared/StaticImage";
import stratyAvatar from "@/public/straty-chat-small.webp";
import stratyAvatar128 from "@/public/straty-chat-128.webp";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site";
import { PAGE_BOOTSTRAP } from "@/lib/page-bootstrap";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "200 800",
  // A late font swap moved service copy in the cold mobile audit. Preload the
  // face, but retain the metric-adjusted fallback if the network misses paint.
  display: "optional",
  variable: "--font-inter",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} - Better strategy. Stronger business.`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} - Better strategy. Stronger business.`,
    description: SITE.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} - Better strategy. Stronger business.`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PAGE_BOOTSTRAP }}
        />
      </head>
      <body>
        <SiteHeader links={NAV_LINKS} name={SITE.name} tagline={SITE.tagline} />
        <main id="main">{children}</main>
        <SiteFooter />
        <StratySupport email={SITE.email} services={SERVICES.map(({ name, slug }) => ({ name, slug }))} avatar={<StaticImage src={stratyAvatar} width={64} height={64} sizes="64px" variants={[{ src: stratyAvatar128.src, width: 128 }, { src: stratyAvatar.src, width: 192 }]} loading="eager" fetchPriority="low" alt="" />} />
        <RevealObserver />
      </body>
    </html>
  );
}
