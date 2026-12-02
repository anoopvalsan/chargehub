import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Explore charging locations",
  robots: { index: false, follow: true },
  alternates: { canonical: "/locations/" },
};
export default function LegacyPage() {
  return (
    <section className="container page-heading">
      <span className="eyebrow">ChargeHub charging solutions</span>
      <h1>Find your next charging stop.</h1>
      <p>Our charging directory has moved to Locations.</p>
      <Link className="button" href="/locations/">
        Explore charging locations
      </Link>
    </section>
  );
}
