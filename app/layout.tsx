import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer, Transition } from "@/components/ui";
import "./globals.css";
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL("https://ev.zedqhub.com"),
  title: {
    default: "ChargeHub | Charging on the road and at home",
    template: "%s | ChargeHub Kerala",
  },
  description:
    "Explore EV charging locations in Kerala and home charger installation with ChargeHub.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ChargeHub",
    title: "ChargeHub | Charging on the road and at home",
    description: "Find charging locations and plan your home charging setup.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "ChargeHub — charging on the road and at home",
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
