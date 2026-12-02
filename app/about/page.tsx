import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, HousePlug, Cable } from "lucide-react";
import { Reveal, CTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "About ChargeHub charging solutions",
  description:
    "ChargeHub focuses on charging locations and home charger installations in Kerala.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About ChargeHub | EV charging solutions",
    description: "Connecting everyday journeys with convenient charging.",
    url: "/about/",
    images: ["/og.png"],
  },
};
export default function About() {
  return (
    <>
      <section className="container page-heading">
        <span className="eyebrow">
          Rooted in Kerala. Connected to your day.
        </span>
        <h1>
          A better charging routine.
          <br />
          Wherever life takes you.
        </h1>
        <p>
          ChargeHub focuses on two everyday needs: finding charging stations and
          installing a charging point at home.
        </p>
      </section>
      <Reveal className="container story">
        <img
          src="/kerala.webp"
          width="800"
          height="450"
          alt="A traditional houseboat on Kerala’s palm-lined backwaters"
        />
        <div>
          <span className="eyebrow">The ChargeHub approach</span>
          <h2>
            Make the next charge
            <br />
            easier to plan.
          </h2>
          <p>
            Busy commutes, weekend drives and time at home all call for
            different charging routines. Clear information helps you decide
            where and how to plug in.
          </p>
          <p>
            Our website brings charger types and published power ratings into
            view, alongside a straightforward route to discussing a home
            installation.
          </p>
          <p>
            For home charging, we start with your parking space, vehicle
            compatibility and electrical supply. For charging on the road, we
            help you understand the information to check before travelling.
          </p>
        </div>
      </Reveal>
      <section className="container section">
        <h2 className="sr-only">Our focus</h2>
        <div className="values">
          {[
            [
              MapPin,
              "Useful location details",
              "See connector counts and power ratings for selected GO EC locations, with links to the published source.",
            ],
            [
              Cable,
              "Clear charging information",
              "Understand the difference between connector compatibility, rated power and the speed your EV can accept.",
            ],
            [
              HousePlug,
              "Practical home installation",
              "Begin with a site assessment and agree the equipment and scope before installation.",
            ],
          ].map(([Icon, title, copy]) => {
            const I = Icon as typeof MapPin;
            return (
              <article key={String(title)}>
                <I size={30} />
                <h3>{String(title)}</h3>
                <p>{String(copy)}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="container advice">
        <h2>About the station information</h2>
        <p>
          GO EC is the source and listed network for the charging stations
          featured here. Their locations are not presented as ChargeHub-owned
          assets. ChargeHub’s relationship with GO EC has not been confirmed.
          Live status, prices and access conditions should be checked with GO
          EC.
        </p>
        <a
          className="text-link"
          href="https://www.goecworld.com/chargers/keralam"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit the GO EC station directory
        </a>
      </section>
      <section className="container section location">
        <div>
          <span className="eyebrow">Based around your journey</span>
          <h2>Charging in Kerala.</h2>
          <p>
            Explore the directory for individual locations. For a home
            installation, share your district and parking arrangement so we can
            confirm service coverage.
          </p>
          <Link className="button" href="/locations/">
            Find charging locations
          </Link>
        </div>
        <iframe
          title="Map of Kerala, India — regional overview"
          src="https://maps.google.com/maps?q=Kerala%2C%20India&t=&z=7&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
      <CTA />
    </>
  );
}
