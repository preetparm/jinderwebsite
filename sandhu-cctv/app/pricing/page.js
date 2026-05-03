import Link from 'next/link';
import { SITE, PRICING } from '../../lib/config';

export const metadata = { title: `Pricing — ${SITE.name}` };

export default function PricingPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Packages</div>
          <div className="section-title">Pricing Plans</div>
          <div className="section-desc" style={{marginBottom:0}}>
            Transparent, affordable packages for every type of property. All prices include installation.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="pricing-grid">
            {PRICING.map(p => (
              <div className={`pricing-card ${p.featured ? 'featured' : ''}`} key={p.name}>
                <div className="plan-name">{p.name}</div>
                <div className="plan-price">{p.price}<span>{p.unit}</span></div>
                <div className="plan-sub">{p.sub}</div>
                <ul className="plan-features">
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <Link
                  href="/contact"
                  className={p.featured ? 'btn-primary' : 'btn-outline'}
                  style={{width:'100%',textAlign:'center',display:'block'}}
                >
                  Get Quote
                </Link>
              </div>
            ))}
          </div>
          <p style={{marginTop:'1.5rem',color:'var(--muted)',fontSize:'0.82rem',textAlign:'center'}}>
            * Custom packages available for large sites. Call {SITE.phone1} for a personalised quote.
          </p>
        </div>
      </section>
    </>
  );
}
