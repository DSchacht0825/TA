import StarRating from "./StarRating";
import { business } from "../data/business";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Dublin &amp; Greater Columbus, Ohio</p>
          <h1>Gutters, power washing, junk removal &amp; handyman work — done right.</h1>
          <p className="hero-sub">
            TA Handyman is the local, five-star team homeowners call for
            gutter cleaning, exterior washing, junk removal and general
            handyman work — fast scheduling, fair pricing, and clean
            finished jobs.
          </p>

          <div className="hero-trust">
            <StarRating />
            <span className="hero-trust-text">
              {business.rating.toFixed(1)} · {business.reviewCount} Google
              Reviews
            </span>
          </div>

          <div className="hero-actions">
            <a href={business.phoneHref} className="btn btn-primary btn-lg">
              Call {business.phone}
            </a>
            <a href={business.smsHref} className="btn btn-outline btn-lg">
              Text for a Free Quote
            </a>
          </div>

          <p className="hero-hours">
            🕐 {business.hours} &nbsp;·&nbsp; 📍 Dublin, OH
          </p>
        </div>
      </div>
    </section>
  );
}
