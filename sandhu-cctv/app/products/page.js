import { SITE, PRODUCTS } from '../../lib/config';

export const metadata = { title: `Products — ${SITE.name}` };

export default function ProductsPage() {
  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <div className="section-tag">Our Products</div>
          <div className="section-title">Security Equipment</div>
          <div className="section-desc" style={{marginBottom:0}}>
            We supply original, branded products from top manufacturers with full warranty.
          </div>
        </div>
      </div>
      <section>
        <div className="section-inner">
          <div className="products-grid">
            {PRODUCTS.map(p => (
              <div className="product-card" key={p.name}>
                <div className="product-img">{p.icon}</div>
                <div className="product-body">
                  <div className="product-badge">{p.badge}</div>
                  <div className="product-name">{p.name}</div>
                  <div className="product-desc">{p.desc}</div>
                  <div className="product-price">{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
