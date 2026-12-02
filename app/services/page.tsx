import type { Metadata } from "next";
import Link from "next/link";
import {
  HousePlug,
  Cable,
  ShieldCheck,
  ClipboardCheck,
  Check,
} from "lucide-react";
import { Reveal, CTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "Home charger installation",
  description:
    "Plan a home EV charger with ChargeHub: electrical assessment, charger selection, installation and commissioning.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Home charger installation | ChargeHub",
    description: "Bring everyday EV charging home.",
    url: "/services/",
    images: ["/og.png"],
  },
};
const steps = [
  {
    Icon: HousePlug,
    title: "Tell us about your home",
    heading: "Start with your parking space.",
    copy: "Share your location, EV model, parking arrangement and approximate distance to your electrical panel. We’ll use this to plan an assessment.",
    items: [
      "Dedicated or shared parking access",
      "Cable route and installation position",
    ],
  },
  {
    Icon: Cable,
    title: "Electrical site assessment",
    heading: "Choose power your home can support.",
    copy: "A qualified installer checks the supply, available load and installation route before the charger and scope are agreed.",
    items: [
      "Supply capacity and earthing review",
      "Protection and load-management requirements",
    ],
  },
  {
    Icon: ShieldCheck,
    title: "Charger selection & installation",
    heading: "A clear scope. A compatible charger.",
    copy: "Match the charger to your vehicle’s AC limit and the assessed electrical supply. Confirm hardware, cabling, protection and any additional work in the quotation.",
    items: [
      "Compatible connector and rated output",
      "Written quotation before installation",
    ],
  },
  {
    Icon: ClipboardCheck,
    title: "Commissioning & handover",
    heading: "Ready for your everyday routine.",
    copy: "Installation includes commissioning checks and a practical introduction to the charger. Ask about hardware warranty, service arrangements and any smart features included.",
    items: [
      "Charging demonstration and controls",
      "Handover documents and care guidance",
    ],
  },
];
export default function Services() {
  return (
    <>
      <section className="page-heading container">
        <span className="eyebrow">Home charger installation</span>
        <h1>
          Come home.
          <br />
          Plug in. Carry on.
        </h1>
        <p>
          A dedicated charging point, planned around your EV and your home’s
          electrical supply.
        </p>
        <Link
          className="button"
          href="/contact/?service=Home%20charger%20installation"
        >
          Request a site assessment
        </Link>
      </section>
      <div className="container service-list">
        {steps.map(({ Icon, title, heading, copy, items }, i) => (
          <Reveal className="service-row" key={title}>
            <div className="service-icon">
              <Icon size={46} strokeWidth={1.3} />
              <span>{title}</span>
            </div>
            <div>
              <h2>{heading}</h2>
              <p>{copy}</p>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <span className="service-index" aria-hidden="true">
              0{i + 1}
            </span>
          </Reveal>
        ))}
      </div>
      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Power, explained</span>
            <h2>
              The right rating starts
              <br />
              with your supply.
            </h2>
          </div>
        </div>
        <div className="values charging-guide">
          <article>
            <h3>Single-phase charging</h3>
            <p>
              Discuss a suitable AC charger for your available load. A
              higher-rated charger will not overcome your EV’s onboard charging
              limit.
            </p>
          </article>
          <article>
            <h3>Three-phase charging</h3>
            <p>
              Higher AC output may require a suitable three-phase supply and a
              compatible vehicle. The site assessment determines feasibility.
            </p>
          </article>
          <article>
            <h3>Clear installation costs</h3>
            <p>
              Charger hardware, cable length, electrical upgrades and protection
              affect the final quote. Pricing and installation dates are
              confirmed after assessment.
            </p>
          </article>
        </div>
        <p className="disclaimer">
          Home installation is a ChargeHub service described in the client
          brief. Hardware brands, available power ratings, service coverage and
          warranties are confirmed through enquiry. GO EC station listings are a
          separate reference; GO EC’s website states it does not provide
          private-home charging installations.
        </p>
      </section>
      <CTA />
    </>
  );
}
