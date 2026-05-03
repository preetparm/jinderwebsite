import { SITE, ABOUT_FEATURES } from '../../lib/config';

export const metadata = { title: `About — ${SITE.name}` };

export default function AboutPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Who We Are</div>
          <div className="section-title">About {SITE.name}</div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="about-grid">
            <div>
              <p style={{color:'var(--muted)',lineHeight:'1.8',marginBottom:'1.5rem',fontSize:'0.95rem'}}>
                {SITE.name} is a trusted security solutions provider based in{' '}
                <strong style={{color:'var(--cyan)'}}>Anandpur Sahib, Punjab</strong> with over 10
                years of experience in CCTV installation and surveillance systems. We serve homes,
                businesses, shops, hospitals and industrial premises across the region.
              </p>
              <p style={{color:'var(--muted)',lineHeight:'1.8',marginBottom:'2rem',fontSize:'0.95rem'}}>
                Our mission is to deliver state-of-the-art security systems at affordable prices,
                backed by exceptional customer support and technical expertise.
              </p>
              {ABOUT_FEATURES.map(f => (
                <div className="about-feature" key={f.title}>
                  <div className="about-dot"></div>
                  <div>
                    <div className="about-feat-title">{f.title}</div>
                    <div className="about-feat-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="about-visual">📡</div>
          </div>
        </div>
      </section>
    </>
  );
}
