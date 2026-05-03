import { SITE, TESTIMONIALS } from '../../lib/config';

export const metadata = { title: `Reviews — ${SITE.name}` };

export default function ReviewsPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Client Reviews</div>
          <div className="section-title">What Our Clients Say</div>
          <div className="section-desc" style={{marginBottom:0}}>
            Trusted by 500+ homes and businesses across Punjab.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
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
