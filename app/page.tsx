import type { Metadata } from "next";
import Link from "next/link";
import {
  HousePlug,
  PlugZap,
  MapPin,
  ShieldCheck,
  Cable,
  BatteryCharging,
} from "lucide-react";
import { Reveal, CTA } from "@/components/ui";
import { StationGrid, SourceNote } from "@/components/stations";
export const metadata: Metadata = {
  title: "EV charging locations & home installation",
  description:
    "Plan your charging stops in Kerala and enquire about a home charger installation with ChargeHub.",
  alternates: { canonical: "/" },
};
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
          <span className="hero-label">Charging for the way Kerala moves</span>
          <h1>
            Power your journey.
            <br />
            At home. <span>On the road.</span>
          </h1>
          <p>
            Find a charging stop along your route.
            <br className="desktop" /> Bring convenient everyday charging to
            your home.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/locations/">
              Find charging locations
            </Link>
            <Link className="button glass" href="/services/">
              Explore home charging
            </Link>
          </div>
          <div className="hero-assurance">
            <span>
              <PlugZap size={18} /> AC and DC charging
            </span>
            <span>
              <HousePlug size={18} /> Home charger installation
            </span>
          </div>
        </div>
        <div className="hero-caption">
          <span>Your next stop, connected.</span>
          <span>Made for everyday electric journeys</span>
        </div>
      </section>
      <div className="benefit-strip">
        <div className="container">
          <span>
            <MapPin /> Location-led charger listings
          </span>
          <span>
            <PlugZap /> Connector and power details
          </span>
          <span>
            <HousePlug /> Charging at home
          </span>
          <span>
            <ShieldCheck /> Site assessment first
          </span>
        </div>
      </div>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Charging across Kerala</span>
            <h2>
              Know where to stop.
              <br />
              Know how to connect.
            </h2>
          </div>
          <div>
            <p>
              Selected locations from GO EC’s published directory.
              <br />
              Connector counts and ratings, clearly explained.
            </p>
            <Link className="text-link" href="/locations/">
              Browse charging locations
            </Link>
          </div>
        </div>
        <StationGrid featured />
        <SourceNote />
      </section>
      <section className="why-section">
        <div className="container why-grid">
          <Reveal>
            <div className="landscape">
              <img
                src="/kerala.webp"
                width="800"
                height="450"
                alt="Palm-lined Kerala backwaters with a traditional houseboat"
                loading="lazy"
              />
              <div className="landscape-note">
                <HousePlug size={28} />
                <span>
                  Park. Plug in.
                  <br />
                  <strong>Make charging part of home.</strong>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Home charger installation</span>
            <h2>
              Your own charging point.
              <br />A simpler daily routine.
            </h2>
            <p>
              ChargeHub helps plan a home charging setup around your parking
              space, vehicle and available electrical supply.
            </p>
            <div className="reasons">
              {[
                [
                  HousePlug,
                  "A setup that fits your home",
                  "Start with parking access, cable routing and an electrical load assessment.",
                ],
                [
                  Cable,
                  "The right charger for your EV",
                  "Match the connector and power rating to your vehicle and supply.",
                ],
                [
                  ShieldCheck,
                  "Installation with a clear handover",
                  "Agree the scope, installation requirements and commissioning checks before work begins.",
                ],
              ].map(([Icon, title, copy]) => {
                const I = Icon as typeof HousePlug;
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
            <Link href="/services/" className="text-link">
              See the installation process
            </Link>
          </Reveal>
        </div>
      </section>
      <Reveal className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Before you plug in</span>
            <h2>
              Choose by connection.
              <br />
              Plan around your day.
            </h2>
          </div>
        </div>
        <div className="values charging-guide">
          <article>
            <PlugZap size={28} />
            <h3>A quicker stop with DC</h3>
            <p>
              Use a compatible DC connection when you need to top up during a
              journey. Check the station rating and your vehicle’s charging
              limit.
            </p>
          </article>
          <article>
            <BatteryCharging size={28} />
            <h3>More time, more flexibility</h3>
            <p>
              AC charging can suit longer parking stays. The onboard charger
              determines how much AC power your EV can accept.
            </p>
          </article>
          <article>
            <HousePlug size={28} />
            <h3>A routine at home</h3>
            <p>
              A dedicated charging point can make daily top-ups convenient.
              Installation suitability depends on your home’s electrical setup.
            </p>
          </article>
        </div>
      </Reveal>
      <CTA />
    </>
  );
}
