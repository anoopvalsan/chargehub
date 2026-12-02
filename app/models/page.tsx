import type { Metadata } from "next";
import { ModelGrid } from "@/components/models";
import { CTA, Reveal } from "@/components/ui";
export const metadata: Metadata = {
  title: "Electric models",
  description:
    "Explore illustrative electric hatchbacks and SUVs, compare range, charging and prices, and book a ChargeHub consultation.",
  openGraph: {
    title: "Electric models | ChargeHub",
    description:
      "Explore illustrative electric hatchbacks and SUVs, compare range, charging and prices, and book a ChargeHub consultation.",
    url: "/models/",
    images: ["/og.png"],
  },
  alternates: { canonical: "/models/" },
};
export default function Models() {
  return (
    <>
      <section className="page-heading container">
        <span className="eyebrow">A fresh start for every journey</span>
        <h1>Find your electric.</h1>
        <p>
          City streets, coastal weekends, family road trips.
          <br />
          Start with the way you drive. We’ll help with the rest.
        </p>
      </section>
      <Reveal className="container section compact">
        <div className="catalog-note">
          Concept collection · 3 illustrative models
        </div>
        <h2 className="sr-only">Explore electric model concepts</h2>
        <ModelGrid compare />
        <p className="disclaimer">
          These are fictional model concepts with illustrative ex-showroom price
          ranges. Availability, on-road prices, homologated range and charging
          times must be confirmed before purchase. Real-world range varies with
          use, weather and load. DC charging depends on charger capacity and
          battery conditions.
        </p>
      </Reveal>
      <section className="container advice">
        <h2>A range figure is only the beginning.</h2>
        <p>
          Bring your usual commute, parking setup and travel plans. We’ll walk
          through charging access and ownership costs so you can choose with
          confidence.
        </p>
      </section>
      <CTA />
    </>
  );
}
