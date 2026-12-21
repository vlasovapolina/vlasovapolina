import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vlasovapolina.com"),
  title: "Polina Vlasova — UI/UX & Graphic Designer",
  description: "Multidisciplinary designer crafting digital experiences and visual identities. Based in Warsaw.",
  icons: { icon: "/favicon.png" },
  openGraph: { title: "Polina Vlasova — UI/UX & Graphic Designer", siteName: "Polina Vlasova", url: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={GeistSans.variable}><body>{children}</body></html>;
}
