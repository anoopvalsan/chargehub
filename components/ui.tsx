"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { Zap, Menu, X, MapPin, PlugZap } from "lucide-react";
export const links = [
  ["Home", "/"],
  ["Locations", "/locations/"],
  ["Home charging", "/services/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container nav">
        <Link href="/" className="logo" aria-label="ChargeHub home">
          <span className="logo-icon">
            <Zap fill="currentColor" size={22} />
          </span>
          Charge<span>Hub</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "navigation open" : "navigation"}
        >
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="button small nav-cta" href="/contact/">
          Request installation
        </Link>
        <button
          className="menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <span className="logo-icon">
                <Zap size={22} fill="currentColor" />
              </span>
              Charge<span>Hub</span>
            </Link>
            <p>
              A better drive. A greener Kerala.
              <br />
              Charging on the road and at home.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {links.slice(1).map(([label, url]) => (
              <Link href={url} key={url}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Charging in Kerala</h3>
            <p>
              <MapPin size={16} /> Kerala, India
            </p>
            <Link href="/locations/">Explore charging locations</Link>
            <p>Check station access with the operator.</p>
          </div>
          <div>
            <h3>Bring charging home</h3>
            <p>Plan a charger for your parking space.</p>
            <Link href="/contact/" className="button">
              Ask about installation
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} ChargeHub. All rights reserved.
          </span>
          <span>Made for the road ahead.</span>
        </div>
      </div>
    </footer>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export function Transition({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const reduced = useReducedMotion();
  return (
    <motion.div
      key={path}
      initial={reduced ? false : { y: 4 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}
export function Counter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || !ref.current) return;
    if (reduced) {
      ref.current.textContent = value.toLocaleString("en-IN");
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent = Math.round(v).toLocaleString("en-IN");
      },
    });
    return () => controls.stop();
  }, [seen, value, reduced]);
  return (
    <div>
      <strong>
        <span ref={ref}>{value.toLocaleString("en-IN")}</span>
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}
export function CTA() {
  return (
    <section className="container cta">
      <div>
        <span className="eyebrow">Charging that fits your everyday</span>
        <h2>
          On your route.
          <br />
          At your front door.
        </h2>
        <p>
          Explore charging locations or talk to ChargeHub about installing a
          charger at home.
        </p>
        <Link href="/contact/" className="button">
          Request a home charger
        </Link>
      </div>
      <PlugZap className="cta-plug" strokeWidth={0.8} aria-hidden="true" />
    </section>
  );
}
