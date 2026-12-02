import type { Metadata } from "next";
import { MapPin, Clock, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = {
  title: "Contact & book a test drive",
  description:
    "Enquire about EVs, charging or a test drive with ChargeHub in Kochi, Kerala. Prepare your email enquiry and plan a visit.",
  openGraph: {
    title: "Contact & book a test drive | ChargeHub",
    description:
      "Enquire about EVs, charging or a test drive with ChargeHub in Kochi, Kerala. Prepare your email enquiry and plan a visit.",
    url: "/contact/",
    images: ["/og.png"],
  },
  alternates: { canonical: "/contact/" },
};
export default function Contact() {
  return (
    <>
      <section className="page-heading container">
        <span className="eyebrow">Every good journey starts with hello</span>
        <h1>Let’s get you moving.</h1>
        <p>
          A question, a test drive, or just a little EV curiosity.
          <br />
          We’re here to help you take the next step.
        </p>
      </section>
      <section className="container contact-layout">
        <ContactForm />
        <aside className="contact-aside">
          <div>
            <MapPin />
            <h2>Visit ChargeHub</h2>
            <p>Kochi, Kerala, India</p>
            <p>
              Exact showroom address to be confirmed. Please enquire before
              planning your visit.
            </p>
            <a
              href="https://www.google.com/maps/search/Kochi+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Explore Kochi on Maps
            </a>
          </div>
          <div>
            <Clock />
            <h2>Showroom hours</h2>
            <dl>
              <div>
                <dt>Monday–Saturday</dt>
                <dd>9:30 am–6:30 pm</dd>
              </div>
              <div>
                <dt>Sunday</dt>
                <dd>By appointment</dd>
              </div>
            </dl>
            <p>
              Indicative hours, Indian Standard Time. Confirm your appointment
              before travelling.
            </p>
          </div>
          <div>
            <Mail />
            <h2>Write to us</h2>
            <p>hello@ev.zedqhub.com</p>
            <p>Example contact address awaiting verification.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
