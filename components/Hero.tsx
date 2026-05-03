import { HashLink } from "./HashLink";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-eyebrow">Premium Auto Detailing</div>
      <h1>
        Your Car.
        <br />
        <em>Perfected.</em>
      </h1>
      <p className="hero-sub">
        Aervante delivers meticulous, concierge-level detailing that restores, protects, and elevates every vehicle we
        touch.
      </p>
      <div className="hero-actions">
        <HashLink section="booking" className="btn-primary">
          Book a Detail
        </HashLink>
        <HashLink section="services" className="btn-ghost">
          View Packages →
        </HashLink>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line" />
        Scroll
      </div>
    </section>
  );
}
