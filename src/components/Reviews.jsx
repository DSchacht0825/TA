import StarRating from "./StarRating";
import { reviews, business } from "../data/business";

export default function Reviews() {
  return (
    <section id="reviews" className="section section-alt">
      <div className="container">
        <h2>What Homeowners Say</h2>
        <div className="reviews-summary">
          <StarRating size={22} />
          <span>
            {business.rating.toFixed(1)} rating from {business.reviewCount}{" "}
            Google reviews
          </span>
        </div>

        <div className="reviews-grid">
          {reviews.map((r) => (
            <blockquote className="review-card" key={r.name}>
              <StarRating size={14} />
              <p>&ldquo;{r.text}&rdquo;</p>
              <footer>
                <span className="review-name">{r.name}</span>
                <span className="review-time">{r.timeAgo}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <a
          href={business.mapsSearchUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
        >
          Read All Reviews on Google
        </a>
      </div>
    </section>
  );
}
