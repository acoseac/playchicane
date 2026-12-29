import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StoreBar from "@/components/StoreBar";
import { site } from "@/lib/site";
import "./globals.css";
import "./chrome.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });

const title = "Chicane: Racing Manager, the racing team game for iPhone and iPad";
const description =
  "Run your own racing team in 1992. Pick two drivers, build the car and make the calls on race day. A racing manager game for iPhone and iPad that plays offline, with no ads.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.shortName}` },
  description,
  applicationName: site.shortName,
  openGraph: {
    type: "website",
    siteName: site.shortName,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Chicane: Racing Manager. You run the team." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  icons: { icon: [{ url: "/icon.png", type: "image/png" }], apple: "/apple-touch-icon.png" },
};

export const viewport = { themeColor: "#121212", colorScheme: "dark" as const };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <StoreBar />
      </body>
    </html>
  );
}
