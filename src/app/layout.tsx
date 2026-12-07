import type { Metadata, Viewport } from "next";
import { Lexend, Lexend_Deca } from "next/font/google";
import { HtmlLang } from "@/components/html-lang";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  variable: "--font-lexend-deca",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const localeScript =
  'try{var m=document.cookie.match(/(?:^|; )rv_locale=([^;]*)/);var l=m&&decodeURIComponent(m[1]);if(l==="fr"||l==="en")document.documentElement.lang=l;}catch(e){}';

export const metadata: Metadata = {
  title: {
    default: "Royal Vet Training Knowledge Centre",
    template: "%s · Royal Vet",
  },
  description: "Internal training for Royal Vet veterinary teams in Canada and the United States.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#10112b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lexend.variable} ${lexendDeca.variable} h-full`} suppressHydrationWarning>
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
