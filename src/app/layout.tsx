import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { HtmlLang } from "@/components/html-lang";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const localeScript =
  'try{var m=document.cookie.match(/(?:^|; )rv_locale=([^;]*)/);var l=m&&decodeURIComponent(m[1]);if(l==="fr"||l==="en")document.documentElement.lang=l;}catch(e){}';

export const metadata: Metadata = {
  title: {
    default: "RoyalVet Training Knowledge Centre",
    template: "%s · RoyalVet",
  },
  description: "Internal training for RoyalVet veterinary teams in Canada and the United States.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0c2340",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${fraunces.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col antialiased">
        <script dangerouslySetInnerHTML={{ __html: localeScript }} />
        <HtmlLang />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content / Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
