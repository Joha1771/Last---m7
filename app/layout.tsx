import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TechStore — Premium Tech Products",
    template: "%s | TechStore",
  },
  description:
    "Shop the latest laptops, desktops, peripherals and PC parts. Fast shipping, great prices.",
  keywords: ["laptops", "desktops", "peripherals", "tech store", "gaming PC"],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://techstore.com",
    siteName: "TechStore",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
