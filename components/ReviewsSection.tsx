import { ReviewStars } from "./ReviewStars";

const reviews = [
  {
    quote:
      `"Honestly the best money I've spent on my car. The Signature package made my 3-year-old Audi look like it just rolled off the lot. They got every crevice — I was blown away."`,
    initials: "JM",
    name: "James M.",
    vehicle: "2021 Audi A5 · Signature Detail"
  },
  {
    quote:
      '"I brought my 911 in for the Concierge package before a show and it came back absolutely flawless. The paint correction alone is worth every penny. Aervante is the only shop I trust."',
    initials: "CR",
    name: "Christina R.",
    vehicle: "2020 Porsche 911 · Concierge Detail"
  },
  {
    quote:
      '"Super professional, on time, and the results speak for themselves. My black Tahoe always had swirls — they wiped them out completely. Booked again for next month already."',
    initials: "DT",
    name: "David T.",
    vehicle: "2022 Chevy Tahoe · Signature Detail"
  },
  {
    quote:
      '"The mobile service is a game changer. They came to my office while I was in meetings and my car was ready when I walked out. Spotless inside and out. Highly recommend."',
    initials: "AK",
    name: "Alicia K.",
    vehicle: "2023 Tesla Model S · Essential Detail"
  },
  {
    quote:
      '"I was skeptical about the price but one look at my car afterward and I understood completely. The ceramic coating application was perfect — water just beads right off."',
    initials: "MG",
    name: "Marcus G.",
    vehicle: "2021 BMW X5 · Concierge + Ceramic"
  },
  {
    quote:
      `"My kids absolutely destroyed the interior. Dog hair, juice stains, the works. Aervante brought it back to life — I could not believe it was the same car. They're miracle workers."`,
    initials: "SL",
    name: "Sarah L.",
    vehicle: "2019 Honda Pilot · Signature Detail"
  }
] as const;

export function ReviewsSection() {
  return (
    <section id="reviews">
      <div className="section-header">
        <div className="section-tag">Client Reviews</div>
        <h2 className="section-title">
          What Our <em>Clients</em> Say
        </h2>
        <div className="section-rule" />
      </div>
      <div className="reviews-grid">
        {reviews.map((r) => (
          <div key={r.initials + r.name} className="review-card">
            <ReviewStars />
            <p className="review-text">{r.quote}</p>
            <div className="review-author">
              <div className="review-avatar">{r.initials}</div>
              <div>
                <div className="review-name">{r.name}</div>
                <div className="review-vehicle">{r.vehicle}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
