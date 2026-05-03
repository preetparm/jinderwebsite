import Link from 'next/link';
import { SITE, SERVICES, TESTIMONIALS } from '../lib/config';

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <div className="hero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="hero-badge">{SITE.badgeText}</div>
          <h1>
            {SITE.tagline}<br />
            <span>{SITE.name}</span>
          </h1>
          <p className="hero-sub">{SITE.heroDesc}</p>
          <div className="hero-btns">
            <Link href="/contact" className="btn-primary">Get Free Survey</Link>
            <Link href="/products" className="btn-outline">View Products</Link>
          </div>
          <div className="hero-stats">
            {SITE.stats.map(s => (
              <div className="stat" key={s.label}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* SERVICES PREVIEW */}
      <section>
        <div className="section-inner">
          <div className="section-tag">What We Do</div>
          <div className="section-title">Our Core Services</div>
          <div className="section-desc">
            Complete security solutions tailored for homes, shops, offices and industrial premises.
          </div>
          <div className="services-grid">
            {SERVICES.slice(0, 4).map(s => (
              <div className="service-card" key={s.title}>
                <div className="service-icon">{s.icon}</div>
                <div className="service-title">{s.title}</div>
                <div className="service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:'2rem',textAlign:'center'}}>
            <Link href="/services" className="btn-outline">View All Services →</Link>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* TESTIMONIALS PREVIEW */}
      <section style={{background:'rgba(4,22,34,0.5)'}}>
        <div className="section-inner">
          <div className="section-tag">Client Reviews</div>
          <div className="section-title">What Our Clients Say</div>
          <div className="testi-grid">
            {TESTIMONIALS.map(t => (
              <div className="testi-card" key={t.author}>
                <div className="stars">{'★'.repeat(t.stars)}</div>
                <div className="testi-text">"{t.text}"</div>
                <div className="testi-author">{t.author}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
