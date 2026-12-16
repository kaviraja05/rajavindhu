import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getBag } from '../lib/cart';

export default function StoreHeader({ activePage = '' }) {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const bag = getBag();
      setCartCount(bag.reduce((s, i) => s + Number(i.Qty || 1), 0));
    };
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('rv-cart-updated', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('rv-cart-updated', sync);
    };
  }, []);

  return (
    <header
      className="sticky-top"
      style={{
        background: 'var(--rv-green-deep, #03140b)',
        borderBottom: '1px solid rgba(201,163,58,0.28)'
      }}
    >
      <div className="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <Link href="/" className="text-decoration-none d-flex align-items-center gap-2">
          <span
            style={{
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'var(--rv-gold-2, #e6c86a)',
              fontSize: '1.15rem',
              lineHeight: 1.05
            }}
          >
            RAJA VINDHU
          </span>
        </Link>

        <nav className="d-flex flex-wrap align-items-center gap-3">
          <Link href="/" className={`text-decoration-none ${activePage === 'home' ? 'text-warning fw-semibold' : 'text-light'}`}>
            Home
          </Link>
          <Link href="/#about" className="text-decoration-none text-light">
            About Us
          </Link>
          <Link href="/products" className={`text-decoration-none ${activePage === 'products' ? 'text-warning fw-semibold' : 'text-light'}`}>
            Shop
          </Link>
          <Link href="/#contact" className="text-decoration-none text-light">
            Contact Us
          </Link>
          <Link href="/MemDashBoard" className={`text-decoration-none ${activePage === 'account' ? 'text-warning fw-semibold' : 'text-light'}`}>
            My Account
          </Link>
          <Link href="/MemOrders" className={`text-decoration-none ${activePage === 'orders' ? 'text-warning fw-semibold' : 'text-light'}`}>
            My Orders
          </Link>
          <a
            href="https://wa.me/919247970511"
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none text-success fw-semibold"
          >
            WhatsApp
          </a>
          <Link href="/cart" className="btn btn-sm" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014', fontWeight: 600 }}>
            <i className="fa fa-shopping-cart me-1" />
            Cart ({cartCount})
          </Link>
        </nav>
      </div>
    </header>
  );
}
