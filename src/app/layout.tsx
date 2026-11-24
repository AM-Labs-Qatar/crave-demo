import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Sans_Arabic } from "next/font/google";
import { AmLabsCreditProvider } from "@/components/site/AmLabsCredit";
import { requestLang } from "@/i18n/request-lang";
import "./globals.css";

const sans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

const display = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "700"],
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://crave-demo-eight.vercel.app"),
  title: {
    default: "Crave Holding · Pickup",
    template: "%s · Crave Holding",
  },
  description: "Pickup menus for Float, Aseer Time, and BAG.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Crave Holding · Pickup",
    description: "Pickup menus for Float, Aseer Time, and BAG.",
    siteName: "Crave Holding",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#14110F",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await requestLang();
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${sans.variable} ${display.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <body>
        <AmLabsCreditProvider show>{children}</AmLabsCreditProvider>
      </body>
    </html>
  );
}
