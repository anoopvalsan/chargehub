"use client";
import { useState } from "react";
import Link from "next/link";
import {
  BatteryCharging,
  Gauge,
  Timer,
  Check,
  SlidersHorizontal,
} from "lucide-react";
export const models = [
  {
    name: "City One",
    type: "Electric hatchback",
    price: "₹8–12 lakh",
    range: 250,
    charge: 55,
    power: 60,
    image: "/city.svg",
    tag: "Everyday, electrified",
    color: "mint",
  },
  {
    name: "Coast X",
    type: "Electric compact SUV",
    price: "₹14–19 lakh",
    range: 400,
    charge: 40,
    power: 100,
    image: "/coast.svg",
    tag: "Room for more",
    color: "blue",
  },
  {
    name: "Voyager",
    type: "Electric family SUV",
    price: "₹22–28 lakh",
    range: 500,
    charge: 35,
    power: 150,
    image: "/voyager.svg",
    tag: "Go a little further",
    color: "sand",
  },
];
export function ModelGrid({ compare = false }: { compare?: boolean }) {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <>
      <div className="model-grid">
        {models.map((m) => (
          <article key={m.name} className="model-card">
            <div className={"model-image " + m.color}>
              <span className="model-tag">{m.tag}</span>
              <img
                src={m.image}
                width="600"
                height="330"
                alt={`${m.name} concept electric vehicle illustration`}
                loading="lazy"
              />
            </div>
            <div className="model-content">
              <p className="muted">{m.type}</p>
              <h3>{m.name}</h3>
              <p className="price">
                {m.price}
                <span> indicative ex-showroom</span>
              </p>
              <div className="specs">
                <span>
                  <BatteryCharging />
                  {m.range} km<small>Est. range</small>
                </span>
                <span>
                  <Timer />
                  {m.charge} min<small>10–80% DC</small>
                </span>
                <span>
                  <Gauge />
                  {m.power} kW<small>Motor power</small>
                </span>
              </div>
              {compare ? (
                <button
                  className={
                    "button outline full " +
                    (selected.includes(m.name) ? "selected" : "")
                  }
                  aria-pressed={selected.includes(m.name)}
                  onClick={() =>
                    setSelected((s) =>
                      s.includes(m.name)
                        ? s.filter((n) => n !== m.name)
                        : [...s, m.name],
                    )
                  }
                >
                  {selected.includes(m.name) ? (
                    <Check size={16} />
                  ) : (
                    <SlidersHorizontal size={16} />
                  )}{" "}
                  {selected.includes(m.name)
                    ? "Selected for comparison"
                    : "Add to comparison"}
                </button>
              ) : (
                <Link
                  className="text-link"
                  href={"/contact/?model=" + encodeURIComponent(m.name)}
                >
                  Explore this EV
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      {compare && selected.length > 0 && (
        <section className="comparison" aria-live="polite">
          <h2>Compare your shortlist</h2>
          <div className="table-scroll">
            <table>
              <caption>
                Illustrative specifications; confirm real vehicle details with
                an advisor.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Specification</th>
                  {models
                    .filter((m) => selected.includes(m.name))
                    .map((m) => (
                      <th scope="col" key={m.name}>
                        {m.name}
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Price", "price"],
                  ["Estimated range", "range"],
                  ["DC charge, minutes", "charge"],
                  ["Motor, kW", "power"],
                ].map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {models
                      .filter((m) => selected.includes(m.name))
                      .map((m) => (
                        <td key={m.name}>
                          {m[key as "price" | "range" | "charge" | "power"]}
                          {key === "range" ? " km" : ""}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/contact/" className="button">
            Discuss my shortlist
          </Link>
        </section>
      )}
    </>
  );
}
