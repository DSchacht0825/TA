import { business } from "../data/business";

export default function StickyCallBar() {
  return (
    <div className="sticky-bar" role="complementary" aria-label="Quick contact">
      <a href={business.phoneHref} className="sticky-btn sticky-call">
        Call Now
      </a>
      <a href={business.smsHref} className="sticky-btn sticky-text">
        Text Us
      </a>
    </div>
  );
}
