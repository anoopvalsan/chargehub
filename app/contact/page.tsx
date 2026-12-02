import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = {
  title: "Contact & home charger enquiries",
  description:
    "Ask ChargeHub about a home charger installation or charging location information in Kerala.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Charging enquiries | ChargeHub",
    description:
      "Plan a home charger installation or ask about charging locations.",
    url: "/contact/",
    images: ["/og.png"],
  },
};
export default function Contact() {
  return (
    <>
      <section className="container page-heading">
        <span className="eyebrow">Let’s plan your next connection</span>
        <h1>
          A charging question?
          <br />
          Start here.
        </h1>
        <p>
          Tell us about your home charging needs or the location you’re
          interested in.
        </p>
      </section>
      <section className="container contact-layout">
        <ContactForm />
        <aside className="contact-aside">
          <div>
            <HouseLocation />
            <h2>Charging locations</h2>
            <p>
              Browse published connector details for selected GO EC sites across
              Kerala.
            </p>
            <Link href="/locations/" className="text-link">
              View the station directory
            </Link>
          </div>
          <div>
            <Clock />
            <h2>Access & appointments</h2>
            <p>
              Station hours, access and tariffs vary by location. Confirm these
              directly with GO EC before travelling.
            </p>
            <p>
              Home installation assessments are arranged by appointment. Share
              your location so ChargeHub can confirm coverage and a suitable
              time.
            </p>
          </div>
          <div>
            <Mail />
            <h2>Write to ChargeHub</h2>
            <p>hello@ev.zedqhub.com</p>
            <p>
              Example contact address awaiting verification. This is not GO EC’s
              support mailbox.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
function HouseLocation() {
  return <MapPin />;
}
