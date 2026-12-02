import type { Metadata } from "next";
import Link from "next/link";
import {
  PlugZap,
  HousePlug,
  BadgeIndianRupee,
  Wrench,
  BatteryCharging,
  Check,
} from "lucide-react";
import { Reveal, CTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "EV services & charging",
  description:
    "Explore home charger installation guidance, charging solutions, financing assistance, maintenance and battery health checks.",
  openGraph: {
    title: "EV services & charging | ChargeHub",
    description:
      "Explore home charger installation guidance, charging solutions, financing assistance, maintenance and battery health checks.",
    url: "/services/",
    images: ["/og.png"],
  },
  alternates: { canonical: "/services/" },
};
const services = [
  [
    PlugZap,
    "Charging solutions",
    "Power your day, your way.",
    "Understand AC and DC charging, plan your regular routes, and find a charging routine that works for your home or workplace.",
    ["Charger selection guidance", "Public charging orientation"],
  ],
  [
    HousePlug,
    "Home charger installation",
    "Your driveway. Your charging station.",
    "We help assess your parking and electrical setup, then coordinate installation with a qualified professional.",
    ["Site and load assessment", "Installation and safety guidance"],
  ],
  [
    BadgeIndianRupee,
    "Financing assistance",
    "Make the numbers feel clear.",
    "Explore lender options and understand the down payment, tenure and total repayment before making a commitment.",
    ["Loan documentation support", "Transparent cost discussions"],
  ],
  [
    Wrench,
    "Service & maintenance",
    "Keep the good miles coming.",
    "From tyres and brakes to software and scheduled checks, get practical guidance on keeping your EV ready for the road.",
    ["Scheduled service coordination", "Ownership support"],
  ],
  [
    BatteryCharging,
    "Battery health check",
    "Know what powers your journey.",
    "Understand battery condition and charging habits with diagnostic guidance and a clear explanation of available reports.",
    ["Diagnostic appointment support", "Battery care recommendations"],
  ],
] as const;
export default function Services() {
  return (
    <>
      <section className="page-heading container">
        <span className="eyebrow">Support for every electric mile</span>
        <h1>
          All the way.
          <br />
          Not just the handover.
        </h1>
        <p>Practical help for charging, ownership and everything in between.</p>
      </section>
      <div className="container service-list">
        {services.map(([Icon, title, heading, copy, items], i) => (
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
              <Link
                href={"/contact/?service=" + encodeURIComponent(title)}
                className="text-link"
              >
                Enquire about {title.toLowerCase()}
              </Link>
            </div>
            <span className="service-index" aria-hidden="true">
              0{i + 1}
            </span>
          </Reveal>
        ))}
      </div>
      <p className="container disclaimer">
        Service scope, partners, fees and appointments are subject to
        confirmation. Finance is subject to lender eligibility and approval.
        Electrical work requires a site assessment.
      </p>
      <CTA />
    </>
  );
}
