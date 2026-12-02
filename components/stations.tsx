"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin, PlugZap, Zap, Search } from "lucide-react";
import { stations, stationSource } from "@/lib/stations";
export function StationGrid({ featured = false }: { featured?: boolean }) {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("All districts");
  const [type, setType] = useState("All connectors");
  const filtered = (featured ? stations.slice(0, 3) : stations).filter(
    (s) =>
      `${s.name} ${s.city} ${s.district}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()) &&
      (district === "All districts" || s.district === district) &&
      s.chargers.some((c) => type === "All connectors" || c.connector === type),
  );
  return (
    <>
      {!featured && (
        <div className="station-filters">
          <div className="field">
            <label htmlFor="station-search">
              <Search size={16} /> Search by location
            </label>
            <input
              id="station-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Town or station name"
            />
          </div>
          <div className="field">
            <label htmlFor="district">District</label>
            <select
              id="district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              <option>All districts</option>
              {[...new Set(stations.map((s) => s.district))].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="connector">Connector</label>
            <select
              id="connector"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>All connectors</option>
              <option>CCS2</option>
              <option>Type 2</option>
              <option>IEC 60309</option>
            </select>
          </div>
        </div>
      )}
      {!featured && (
        <p className="catalog-note" role="status">
          {filtered.length} of {stations.length} selected GO EC locations
        </p>
      )}
      <div className="model-grid station-grid">
        {filtered.map((s) => (
          <article className="model-card station-card" key={s.id}>
            <div className="station-card-top">
              <span className="station-brand">
                <PlugZap size={20} /> GO EC network
              </span>
              <span className="power-label">
                <Zap size={15} /> Up to{" "}
                {Math.max(...s.chargers.map((c) => c.power))} kW
              </span>
            </div>
            <div className="model-content">
              <p className="station-district">
                <MapPin size={16} />
                {s.district}
              </p>
              <h3>{s.name}</h3>
              <ul className="charger-list">
                {s.chargers.map((c) => (
                  <li key={c.connector + c.power}>
                    <div>
                      <strong>
                        {c.count} × {c.power} kW
                      </strong>
                      <span>{c.connector}</span>
                    </div>
                    <span className="charger-kind">{c.type}</span>
                  </li>
                ))}
              </ul>
              <p className="station-note">
                Published connector ratings. Shared power may apply.
              </p>
              <a
                className="text-link"
                href={stationSource}
                target="_blank"
                rel="noopener noreferrer"
              >
                Check GO EC station details
              </a>
              <Link
                className="station-enquiry"
                href={"/contact/?station=" + encodeURIComponent(s.name)}
              >
                Ask about this location
              </Link>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <h3>No locations match these filters.</h3>
          <p>Try another town, district or connector.</p>
          <button
            className="button outline"
            onClick={() => {
              setQuery("");
              setDistrict("All districts");
              setType("All connectors");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
export function SourceNote() {
  return (
    <p className="disclaimer source-note">
      Selected listings from{" "}
      <a href={stationSource} target="_blank" rel="noopener noreferrer">
        GO EC’s Kerala station directory
      </a>
      , checked 2 December 2026. These stations are listed by GO EC; ChargeHub
      ownership or affiliation is not established. This is not a live
      availability feed. Confirm access, operating hours, tariffs and connector
      status with GO EC before travelling.
    </p>
  );
}
