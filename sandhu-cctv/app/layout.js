import './globals.css';
import Link from 'next/link';
import { SITE, NAV_PAGES, FOOTER_SERVICES } from '../lib/config';

export const metadata = {
  title: 'Sandhu CCTV — Security Solutions Punjab',
  description: 'Professional CCTV installation and surveillance systems across Punjab',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/" className="logo">
            <div className="logo-icon"></div>
            <span>{SITE.name}</span>
          </Link>
          <div className="nav-links">
            {NAV_PAGES.map(p => (
              <Link key={p.href} href={p.href}>{p.label}</Link>
            ))}
          </div>
          <Link href="/contact" className="nav-btn">Get Quote</Link>
        </nav>

        <main>{children}</main>

        <footer>
          <div className="footer-inner">
            <div className="footer-grid">
              <div>
                <div className="footer-brand">{SITE.name}</div>
                <div className="footer-desc">{SITE.footerDesc}</div>
                <div style={{marginTop:'1rem',fontSize:'0.82rem',color:'var(--muted)'}}>
                  📞 {SITE.phone1} | {SITE.phone2}
                </div>
                <div style={{fontSize:'0.82rem',color:'var(--muted)',marginTop:'4px'}}>
                  ✉ {SITE.email}
                </div>
              </div>
              <div>
                <div className="footer-heading">Quick Links</div>
                <ul className="footer-links">
                  {NAV_PAGES.map(p => (
                    <li key={p.href}><Link href={p.href}>{p.label}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="footer-heading">Services</div>
                <ul className="footer-links">
                  {FOOTER_SERVICES.map(s => (
                    <li key={s}><Link href="/services">{s}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="footer-copy">{SITE.copyright}</div>
              <div className="footer-tag">Built with <span>♥</span> for your security</div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
