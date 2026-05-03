import { HashLink } from "./HashLink";

export function ServicesSection() {
  return (
    <section id="services">
      <div className="section-header">
        <div className="section-tag">Our Packages</div>
        <h2 className="section-title">
          Detail Services <em>Tailored</em> to You
        </h2>
        <div className="section-rule" />
      </div>
      <div className="services-grid">
        <div className="service-card">
          <div className="service-num">01</div>
          <div className="service-name">Essential Detail</div>
          <div className="service-price">Starting at $149</div>
          <p className="service-desc">
            A thorough refresh for everyday drivers who want their car looking clean and cared for.
          </p>
          <ul className="service-features">
            <li>Exterior hand wash &amp; dry</li>
            <li>Wheel &amp; tire cleaning</li>
            <li>Interior vacuum &amp; wipe-down</li>
            <li>Window cleaning</li>
            <li>Tire dressing</li>
          </ul>
          <HashLink section="booking" className="service-cta">
            Book Essential
          </HashLink>
        </div>
        <div className="service-card featured">
          <div className="service-badge">Most Popular</div>
          <div className="service-num">02</div>
          <div className="service-name">Signature Detail</div>
          <div className="service-price">Starting at $299</div>
          <p className="service-desc">
            Our most popular package — a full inside-out transformation that turns heads every time.
          </p>
          <ul className="service-features">
            <li>Everything in Essential</li>
            <li>Clay bar paint decontamination</li>
            <li>One-step paint polish</li>
            <li>Sealant or wax protection</li>
            <li>Deep interior shampoo</li>
            <li>Leather conditioning</li>
            <li>Engine bay cleaning</li>
          </ul>
          <HashLink section="booking" className="service-cta">
            Book Signature
          </HashLink>
        </div>
        <div className="service-card">
          <div className="service-num">03</div>
          <div className="service-name">Concierge Detail</div>
          <div className="service-price">Starting at $549</div>
          <p className="service-desc">
            White-glove treatment for show cars, exotics, and clients who demand the absolute best.
          </p>
          <ul className="service-features">
            <li>Everything in Signature</li>
            <li>Multi-stage paint correction</li>
            <li>Ceramic coating application</li>
            <li>Paint protection film consult</li>
            <li>Headlight restoration</li>
            <li>Odor elimination treatment</li>
            <li>Priority scheduling</li>
          </ul>
          <HashLink section="booking" className="service-cta">
            Book Concierge
          </HashLink>
        </div>
      </div>
    </section>
  );
}
