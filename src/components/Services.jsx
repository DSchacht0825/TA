import { services } from "../data/business";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2>What We Do</h2>
        <p className="section-sub">
          From a one-time gutter cleaning to a full property refresh.
        </p>

        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
