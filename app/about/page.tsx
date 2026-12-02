import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, HeartHandshake, ShieldCheck, MapPin } from "lucide-react";
import { Reveal, CTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "About our Kerala EV journey",
  description:
    "Meet the ChargeHub approach: clear EV advice, local understanding and support for a greener drive in Kerala.",
  openGraph: {
    title: "About our Kerala EV journey | ChargeHub",
    description:
      "Meet the ChargeHub approach: clear EV advice, local understanding and support for a greener drive in Kerala.",
    url: "/about/",
    images: ["/og.png"],
  },
  alternates: { canonical: "/about/" },
};
export default function About() {
  return (
    <>
      <section className="page-heading container">
        <span className="eyebrow">Rooted in Kerala. Looking ahead.</span>
        <h1>
          Better journeys
          <br />
          begin with good people.
        </h1>
        <p>
          We believe going electric should feel natural.
          <br />
          Like taking the scenic route home.
        </p>
      </section>
      <Reveal className="container story">
        <img
          src="/kerala.webp"
          width="1000"
          height="1100"
          alt="Green Kerala landscape, the inspiration for ChargeHub"
        />
        <div>
          <span className="eyebrow">The ChargeHub idea</span>
          <h2>
            A cleaner future.
            <br />
            Closer to home.
          </h2>
          <p>
            Kerala moves in its own way. Busy town roads, quiet coastal
            stretches, steep climbs, and plenty of family visits. An EV needs to
            fit that everyday reality.
          </p>
          <p>
            ChargeHub is built around a simple idea: give people the time,
            knowledge and local support to make a confident switch. From the
            first question to the first charge at home, we want the journey to
            feel clear.
          </p>
          <p>
            Our promise is straightforward. Listen first. Explain honestly. Help
            you find what fits.
          </p>
        </div>
      </Reveal>
      <Reveal className="container section values">
        {[
          [
            Leaf,
            "Thoughtful progress",
            "Cleaner mobility starts with practical choices that work for your life.",
          ],
          [
            ShieldCheck,
            "Clarity over jargon",
            "Understand the tradeoffs before you choose your next vehicle.",
          ],
          [
            HeartHandshake,
            "Local, personal support",
            "A conversation with people who understand your roads and routines.",
          ],
        ].map(([Icon, title, copy]) => {
          const I = Icon as typeof Leaf;
          return (
            <article key={String(title)}>
              <I size={30} />
              <h3>{String(title)}</h3>
              <p>{String(copy)}</p>
            </article>
          );
        })}
      </Reveal>
      <section className="section team-section">
        <div className="container">
          <span className="eyebrow">Meet your EV support crew</span>
          <h2>People first. Electric always.</h2>
          <p className="muted">
            Illustrative team profiles; actual team details will be announced.
          </p>
          <div className="team-grid">
            {[
              [
                "AK",
                "Arun Krishnan",
                "EV experience advisor",
                "Helps match your everyday journeys to the right vehicle.",
              ],
              [
                "NM",
                "Nisha Menon",
                "Charging specialist",
                "Makes home charging easier to understand and plan.",
              ],
              [
                "RP",
                "Rahul Pillai",
                "Ownership support",
                "Your point of contact for service and ownership questions.",
              ],
            ].map(([initial, name, role, copy]) => (
              <article key={name}>
                <div className="team-avatar" aria-hidden="true">
                  {initial}
                </div>
                <h3>{name}</h3>
                <span>{role}</span>
                <p>{copy}</p>
                <small>Sample profile</small>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container section location">
        <div>
          <span className="eyebrow">Find us in Kerala</span>
          <h2>
            Let’s talk electric.
            <br />
            In person.
          </h2>
          <p>
            <MapPin size={20} /> Kochi, Kerala, India
          </p>
          <p>
            Showroom address and opening details are being finalised. Please
            enquire before travelling. The map shows central Kochi, not a
            confirmed showroom.
          </p>
          <Link href="/contact/" className="button">
            Plan a visit
          </Link>
        </div>
        <iframe
          title="Map of central Kochi, Kerala — indicative area"
          src="https://maps.google.com/maps?q=Kochi%2C%20Kerala&t=&z=12&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
      <CTA />
    </>
  );
}
