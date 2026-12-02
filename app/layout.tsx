import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer, Transition } from "@/components/ui";
import "./globals.css";
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL("https://ev.zedqhub.com"),
  title: {
    default: "ChargeHub | A greener drive starts here",
    template: "%s | ChargeHub Kerala",
  },
  description:
    "Explore electric vehicles, home charging and EV ownership support with ChargeHub in Kerala. Find your fit and book a test drive.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ChargeHub",
    title: "ChargeHub | A greener drive starts here",
    description: "Your electric journey in Kerala starts here.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "ChargeHub — a greener drive starts here",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className={manrope.className}>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Transition>{children}</Transition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
