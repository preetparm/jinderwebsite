import { SITE, SERVICES } from '../../lib/config';

export const metadata = { title: `Services — ${SITE.name}` };

export default function ServicesPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Our Services</div>
          <div className="section-title">Complete Security Solutions</div>
          <div className="section-desc" style={{marginBottom:0}}>
            From installation to maintenance, we handle everything so you stay protected around the clock.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="services-grid">
            {SERVICES.map(s => (
              <div className="service-card" key={s.title}>
                <div className="service-icon">{s.icon}</div>
                <div className="service-title">{s.title}</div>
                <div className="service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
