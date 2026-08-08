import Logo from "./Logo";
import { business } from "../data/business";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <Logo size={40} />
          <span className="brand-text">TA Handyman</span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
          <a href="#area">Service Area</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href={business.phoneHref} className="btn btn-primary header-call">
          Call {business.phone}
        </a>
      </div>
    </header>
  );
}
