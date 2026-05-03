import { BookingForm } from "./BookingForm";

export function BookingSection() {
  return (
    <section id="booking">
      <div className="booking-inner">
        <div className="booking-info">
          <div className="section-tag">Book a Service</div>
          <h2>
            Ready for a <em>Flawless</em> Finish?
          </h2>
          <p>
            Fill out the form and we&apos;ll reach out within 24 hours to confirm your appointment. Mobile service
            available — we come to you.
          </p>
          <ul className="booking-perks">
            <li className="perk">
              <div className="perk-icon">
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <span>Mobile service — we come to your home or office</span>
            </li>
            <li className="perk">
              <div className="perk-icon">
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <span>100% satisfaction guarantee on every detail</span>
            </li>
            <li className="perk">
              <div className="perk-icon">
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <span>Professional-grade products, every time</span>
            </li>
            <li className="perk">
              <div className="perk-icon">
                <svg viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <span>Flexible scheduling, including weekends</span>
            </li>
          </ul>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
