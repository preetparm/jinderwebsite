import { SITE } from '../../lib/config';

export const metadata = { title: `Contact — ${SITE.name}` };

export default function ContactPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Get In Touch</div>
          <div className="section-title">Contact Us</div>
          <div className="section-desc" style={{marginBottom:0}}>
            Book a free site survey or request a quote today. We respond within 2 hours.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-val">{SITE.phone1}</div>
                  <div className="contact-val">{SITE.phone2}</div>
                  <a
                    className="whatsapp-btn"
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    💬 WhatsApp Us
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-val">{SITE.email}</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <div className="contact-label">Address</div>
                  <div className="contact-val">{SITE.address}</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕐</div>
                <div>
                  <div className="contact-label">Working Hours</div>
                  <div className="contact-val">{SITE.hours}</div>
                </div>
              </div>
              <div style={{background:'var(--card)',border:'1px solid var(--border)',padding:'1.25rem'}}>
                <div style={{fontSize:'0.75rem',letterSpacing:'2px',textTransform:'uppercase',color:'var(--cyan)',marginBottom:'0.5rem'}}>
                  Emergency Support
                </div>
                <div style={{fontSize:'0.85rem',color:'var(--text)'}}>24/7 emergency helpline for existing customers</div>
                <div style={{fontFamily:'Orbitron,monospace',fontSize:'1.1rem',color:'var(--green)',marginTop:'0.5rem'}}>
                  {SITE.phone2}
                </div>
              </div>
            </div>

            <div className="contact-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-group">
                <label className="form-label">Property Type</label>
                <select className="form-input">
                  <option>Home / Residence</option>
                  <option>Shop / Retail</option>
                  <option>Office</option>
                  <option>Factory / Warehouse</option>
                  <option>School / Hospital</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message / Requirements</label>
                <textarea className="form-input" rows={4} placeholder="Describe your CCTV requirements..." />
              </div>
              <button className="btn-primary" style={{width:'100%',marginTop:'0.5rem'}}>
                Send Enquiry →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
