import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { callRetailApi } from '../lib/api';
import { addToBag } from '../lib/cart';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    callRetailApi('RVProducts', { Action: 'List', PCId: '0', PId: '0', PStatus: '0' })
      .then((res) => {
        if (!active) return;
        setProducts(Array.isArray(res?.Table) ? res.Table : []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Unable to load products');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = products.filter((p) => {
    const name = (p.PName || p.ProductName || p.Name || '').toLowerCase();
    const sku = (p.SKU || p.ProductCode || '').toLowerCase();
    const q = search.trim().toLowerCase();
    return !q || name.includes(q) || sku.includes(q);
  });

  const handleAdd = (p) => {
    addToBag(p, 1);
    window.dispatchEvent(new Event('rv-cart-updated'));
    setNotice(`${p.PName || p.ProductName || p.Name || 'Item'} added to cart.`);
    setTimeout(() => setNotice(''), 2500);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Products — RajaVindhu Shop</title>
      </Head>

      <StoreHeader activePage="products" />

      <main className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-1" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>RajaVindhu Shop</h2>
            <p className="small mb-0">Authentic royal feast kits &amp; masalas</p>
          </div>
          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 260, background: 'var(--rv-input, #071e12)', color: '#fff', borderColor: 'rgba(201,163,58,0.4)' }}
            />
            <Link href="/cart" className="btn btn-warning fw-semibold">
              Go to Cart
            </Link>
          </div>
        </div>

        {notice && <div className="alert alert-success py-2">{notice}</div>}
        {error && <div className="alert alert-danger py-2">{error}</div>}
        {loading && <div className="py-5 text-center">Loading products...</div>}

        {!loading && (
          <div className="row g-4">
            {filtered.map((p, idx) => {
              const price = Number(p.DP || p.SalePrice || p.MRP || p.Rate || p.Price || 0);
              const title = p.PName || p.ProductName || p.Name || `Product ${idx + 1}`;
              const img = p.BigImg || p.PrdImage || p.ImagePath || p.Image || '/Images/logo.jpg';
              return (
                <div className="col-sm-6 col-lg-4" key={p.Pid || p.PId || p.SKU || idx}>
                  <div
                    className="card h-100"
                    style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.3)', color: 'var(--rv-cream, #f6eedb)' }}
                  >
                    <div className="p-3 bg-white text-center rounded-top">
                      <img
                        src={img}
                        alt={title}
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/Images/logo.jpg'; }}
                        style={{ height: 180, objectFit: 'contain', maxWidth: '100%' }}
                      />
                    </div>
                    <div className="card-body d-flex flex-column">
                      <div className="small text-warning mb-1">{p.SKU || p.ProductCode || ''}</div>
                      <h5 className="card-title">{title}</h5>
                      <p className="small opacity-75 flex-grow-1">{p.ShortDescription || p.Description || p.Packing || ''}</p>
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <span className="fs-5 fw-bold" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>
                          ₹{price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAdd(p)}
                          className="btn btn-sm fw-semibold"
                          style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {!filtered.length && !error && (
              <div className="col-12 text-center py-5">No products found.</div>
            )}
          </div>
        )}
      </main>

      <StoreFooter />
    </div>
  );
}
