import { business } from "../data/business";

export default function CTA() {
  return (
    <section id="contact" className="cta">
      <div className="container cta-inner">
        <h2>Get a Free Estimate Today</h2>
        <p>
          Call or text us directly — most jobs get scheduled within a day or
          two.
        </p>
        <div className="hero-actions">
          <a href={business.phoneHref} className="btn btn-primary btn-lg">
            Call {business.phone}
          </a>
          <a href={business.smsHref} className="btn btn-outline-light btn-lg">
            Text for a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
