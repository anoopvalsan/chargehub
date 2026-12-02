import type { Metadata } from "next";
import { StationGrid, SourceNote } from "@/components/stations";
import { CTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "Charging locations & charger power",
  description:
    "Explore selected GO EC charging locations in Kerala with published connector types, counts and kW ratings.",
  alternates: { canonical: "/locations/" },
  openGraph: {
    title: "Charging locations | ChargeHub",
    description:
      "Find connector types and charging power at selected Kerala locations.",
    url: "/locations/",
    images: ["/og.png"],
  },
};
export default function Locations() {
  return (
    <>
      <section className="container page-heading">
        <span className="eyebrow">Plan your next charging stop</span>
        <h1>
          The right connection.
          <br />
          Along your route.
        </h1>
        <p>
          Browse selected GO EC locations across Kerala. See the connector mix
          and rated power before planning your stop.
        </p>
      </section>
      <section className="container section compact">
        <h2 className="sr-only">Charging station directory</h2>
        <SourceNote />
        <StationGrid />
      </section>
      <section className="container advice">
        <h2>Rated power is a ceiling, not a charging-time promise.</h2>
        <p>
          Your EV’s charging limit, battery temperature, state of charge and
          power sharing determine the speed you actually receive. Connector
          counts describe published connections, not necessarily independent
          chargers or simultaneous full-power sessions.
        </p>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Know your connection</span>
            <h2>A little charging clarity.</h2>
          </div>
        </div>
        <div className="values charging-guide">
          <article>
            <h3>CCS2 DC</h3>
            <p>
              Direct-current charging for compatible EVs. The selected listings
              include ratings from 25 to 160 kW. Check your vehicle’s DC limit.
            </p>
          </article>
          <article>
            <h3>Type 2 AC</h3>
            <p>
              The selected stations list 7.4 kW connections. Your onboard
              charger and the electrical supply can limit the actual rate.
            </p>
          </article>
          <article>
            <h3>IEC 60309 socket</h3>
            <p>
              The selected listings include 3.3 kW sockets. Confirm the correct
              compatible portable charging equipment with the operator.
            </p>
          </article>
        </div>
      </section>
      <CTA />
    </>
  );
}
