import { SITE, GALLERY } from '../../lib/config';

export const metadata = { title: `Gallery — ${SITE.name}` };

export default function GalleryPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Our Work</div>
          <div className="section-title">Installation Gallery</div>
          <div className="section-desc" style={{marginBottom:0}}>
            A glimpse of our completed projects across residential, commercial and industrial sites.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="gallery-grid">
            {GALLERY.map(g => (
              <div key={g.label}>
                <div className="gallery-item">{g.icon}</div>
                <div className="gallery-label">{g.label}</div>
              </div>
            ))}
          </div>
          <p style={{marginTop:'2rem',color:'var(--muted)',fontSize:'0.85rem'}}>
            📞 Call us at {SITE.phone1} to see real project photos from your area.
          </p>
        </div>
      </section>
    </>
  );
}
