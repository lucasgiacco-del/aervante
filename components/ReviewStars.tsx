export function ReviewStars() {
  return (
    <div className="review-stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="star" />
      ))}
    </div>
  );
}
