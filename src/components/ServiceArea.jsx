import { business } from "../data/business";

export default function ServiceArea() {
  return (
    <section id="area" className="section">
      <div className="container area-inner">
        <div className="area-info">
          <h2>Serving Dublin &amp; the Greater Columbus Area</h2>
          <ul className="area-list">
            <li>
              <strong>Based in:</strong> {business.address.line1},{" "}
              {business.address.line2}
            </li>
            <li>
              <strong>Hours:</strong> {business.hours}
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
          </ul>
          <a
            href={business.mapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            View on Google Maps
          </a>
        </div>

        <div className="area-map">
          <iframe
            title="TA Handyman service area"
            src={business.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
