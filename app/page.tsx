import type { Metadata } from "next";
import Link from "next/link";
import {
  Leaf,
  ShieldCheck,
  PlugZap,
  Headphones,
  BadgeIndianRupee,
  Quote,
  Check,
  MoveUpRight,
} from "lucide-react";
import { Reveal, Counter, CTA } from "@/components/ui";
import { ModelGrid } from "@/components/models";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src="/hero.webp"
          alt=""
          width="1920"
          height="1277"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="hero-label">
            <span /> Kerala’s road to electric
          </span>
          <h1>
            A greener drive.
            <br />A brighter <span>tomorrow.</span>
          </h1>
          <p>
            Meet your next electric vehicle. And a local team
            <br className="desktop" /> that makes every step feel effortless.
          </p>
          <div className="hero-actions">
            <Link href="/models/" className="button">
              Find your electric
            </Link>
            <Link href="/contact/" className="button glass">
              Book a test drive
            </Link>
          </div>
          <div className="hero-assurance">
            <span>
              <ShieldCheck size={18} /> Expert EV guidance
            </span>
            <span>
              <PlugZap size={18} /> Charging made simple
            </span>
          </div>
        </div>
        <div className="hero-caption">
          <span>Less emission. More possibility.</span>
          <span>
            Built for the way Kerala moves <MoveUpRight size={18} />
          </span>
        </div>
      </section>
      <div className="benefit-strip">
        <div className="container">
          <span>
            <Leaf /> Zero tailpipe emissions
          </span>
          <span>
            <BadgeIndianRupee /> Lower everyday running costs
          </span>
          <span>
            <PlugZap /> Wake up to a full charge
          </span>
          <span>
            <Headphones /> Local support, always
          </span>
        </div>
      </div>
      <Reveal className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Find your kind of electric</span>
            <h2>
              For the daily commute.
              <br />
              And the road less travelled.
            </h2>
          </div>
          <div>
            <p>
              From city runabouts to family adventures,
              <br />
              there’s an electric for every journey.
            </p>
            <Link className="text-link" href="/models/">
              View all models
            </Link>
          </div>
        </div>
        <ModelGrid />
        <p className="disclaimer">
          Illustrative model concepts and specifications, not current inventory.
          Prices and range are examples; ask us about available vehicles.
        </p>
      </Reveal>
      <section className="why-section">
        <div className="container why-grid">
          <Reveal>
            <div className="landscape">
              <img
                src="/kerala.webp"
                alt="Palm-lined Kerala backwaters with a traditional houseboat"
                width="1000"
                height="1100"
                loading="lazy"
              />
              <div className="landscape-note">
                <Leaf size={24} />
                <span>
                  A small switch.
                  <br />
                  <strong>A lasting difference.</strong>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">More than a dealership</span>
            <h2>
              Your electric journey.
              <br />
              Our full commitment.
            </h2>
            <p>
              Choosing an EV should feel exciting. We bring clear advice,
              practical charging support, and a little local understanding to
              every conversation.
            </p>
            <div className="reasons">
              {[
                [
                  ShieldCheck,
                  "Honest advice. The right fit.",
                  "Understand range, running costs and charging before you decide.",
                ],
                [
                  PlugZap,
                  "From showroom to your driveway",
                  "Get guidance on home charging, installation and everyday ownership.",
                ],
                [
                  Headphones,
                  "People you can come back to",
                  "A Kerala-based team to help long after your first drive.",
                ],
              ].map(([Icon, title, copy]) => {
                const I = Icon as typeof Check;
                return (
                  <div key={String(title)}>
                    <span className="reason-icon">
                      <I size={23} />
                    </span>
                    <div>
                      <h3>{String(title)}</h3>
                      <p>{String(copy)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link href="/about/" className="text-link">
              Get to know ChargeHub
            </Link>
          </Reveal>
        </div>
      </section>
      <Reveal className="container stats">
        <div>
          <span className="eyebrow">The potential of electric</span>
          <h2>
            Small changes.
            <br />
            Meaningful miles.
          </h2>
        </div>
        <Counter value={0} suffix="" label="Tailpipe emissions while driving" />
        <Counter value={5} suffix="" label="Ownership services in one place" />
        <Counter
          value={100}
          suffix="%"
          label="Focused on your electric journey"
        />
      </Reveal>
      <Reveal className="section testimonials">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Life on the electric side</span>
              <h2>A different way to drive.</h2>
            </div>
            <p>
              Illustrative owner stories.
              <br />
              Real customer reviews coming soon.
            </p>
          </div>
          <div className="testimonial-grid">
            {[
              [
                "“My morning routine? Unplug, and go. Charging at home makes the daily commute so simple.”",
                "Anjali M.",
                "City commuter, Kochi",
                "AM",
              ],
              [
                "“We wanted space for the family and clarity on range. A proper test drive made all the difference.”",
                "Rahul & Neha",
                "Weekend explorers, Thrissur",
                "RN",
              ],
              [
                "“No complicated jargon. Just clear answers about batteries, charging and what ownership could cost.”",
                "Vivek K.",
                "First-time EV buyer, Aluva",
                "VK",
              ],
            ].map(([quote, name, role, initial]) => (
              <article key={name}>
                <Quote size={25} />
                <blockquote>{quote}</blockquote>
                <div className="person">
                  <span>{initial}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{role}</p>
                  </div>
                  <Check size={17} />
                </div>
                <small>Sample testimonial</small>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
      <CTA />
    </>
  );
}
