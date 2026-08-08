import Logo from "./Logo";
import { business } from "../data/business";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="brand footer-brand">
          <Logo size={30} />
          <span className="brand-text">{business.name}</span>
        </div>
        <p>
          {business.address.line1}, {business.address.line2} ·{" "}
          <a href={business.phoneHref}>{business.phone}</a>
        </p>
        <p>
          <a href={business.facebookUrl} target="_blank" rel="noreferrer">
            Follow us on Facebook
          </a>
        </p>
        <p className="footer-copyright">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
