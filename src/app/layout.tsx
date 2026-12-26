import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const mono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const title = "King's J Motors Limited — Showroom | Nairobi, Kenya";
const description =
  "Quality foreign used cars in Nairobi with prices upfront. Mercedes-Benz, Toyota and Volkswagen, bank finance, trade-ins and direct import. Call 0116 300 729.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/images/logo.WebP" },
  openGraph: { title, description, type: "website", locale: "en_KE" },
};

export const viewport: Viewport = {
  themeColor: "#0B0E14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${inter.variable} ${mono.variable} antialiased`}
    >
      <body className="bg-asphalt-obsidian font-body text-crisp-white">
        {children}
      </body>
    </html>
  );
}
