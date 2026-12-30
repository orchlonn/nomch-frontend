import type { Metadata } from "next";
import { Golos_Text, Noto_Sans_Mongolian, Oswald } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { t } from "@/content/mn";
import "./globals.css";

// cyrillic-ext carries Ө and Ү. Check any new typeface for both, and for ₮: many lack them.
const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
});

const mongolian = Noto_Sans_Mongolian({
  variable: "--font-mongolian",
  weight: "400",
  subsets: ["mongolian"],
});

export const metadata: Metadata = {
  title: { default: t.meta.title, template: `%s | ${t.brand}` },
  description: t.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="mn"
      data-scroll-behavior="smooth"
      className={`${golos.variable} ${oswald.variable} ${mongolian.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="absolute start-4 top-2 z-30 -translate-y-20 rounded-lg bg-khadag px-4 py-3 text-on-color focus:translate-y-0"
        >
          {t.skip}
        </a>
        <SiteHeader />
        {/* Outside the pages: Next keeps visited pages mounted, so an id in them would repeat. */}
        <div id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
