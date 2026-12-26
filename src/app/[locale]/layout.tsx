import { MotionConfig } from "motion/react";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/nav/navbar";
import { Cursor } from "@/components/shell/cursor";
import { PageCurtain } from "@/components/shell/page-curtain";
import { Preloader } from "@/components/shell/preloader";
import { ScrollProgress } from "@/components/shell/scroll-progress";
import { SmoothScroll } from "@/components/shell/smooth-scroll";
import { ThemeScript } from "@/components/shell/theme-script";
import { getLanguage, routing } from "@/i18n/routing";
import "./globals.css";

// The generated fallback is Arial, which would take over the Arabic letters
// before Plex gets a chance to draw them.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  adjustFontFallback: false,
  preload: false,
});

const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

// Without scripts, show everything that would have animated in.
const noScriptStyle =
  ".preloader{display:none}[data-reveal],[data-word]{opacity:1!important;transform:none!important;filter:none!important}";

export const viewport: Viewport = { themeColor: "#050916" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return { title: t("title"), description: t("description") };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html
      lang={locale}
      dir={getLanguage(locale).dir}
      data-theme="dark"
      className={`${geist.variable} ${geistMono.variable} ${plex.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <noscript>
          <style>{noScriptStyle}</style>
        </noscript>
        <ThemeScript />
        <SmoothScroll />
        <NextIntlClientProvider>
          <MotionConfig reducedMotion="user">
            <Preloader />
            <PageCurtain />
            <Cursor />
            <ScrollProgress />
            <Navbar />
            <div id="main">{children}</div>
            <Footer />
          </MotionConfig>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
