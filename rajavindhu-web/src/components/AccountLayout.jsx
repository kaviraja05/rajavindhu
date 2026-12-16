import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function AccountLayout({ title = 'My Account', children }) {
  const router = useRouter();
  const [name, setName] = useState('Customer');

  useEffect(() => {
    try {
      const n = sessionStorage.getItem('LoginName');
      if (n) setName(n);
    } catch {}
  }, []);

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('LoginMobile');
      sessionStorage.removeItem('LoginOTP');
      sessionStorage.removeItem('LoginRegId');
      sessionStorage.removeItem('LoginName');
      sessionStorage.removeItem('LoginEmail');
    } catch {}
    router.push('/Login');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <nav
        className="navbar navbar-expand-lg px-4 py-3"
        style={{ background: 'var(--rv-green-deep, #03140b)', borderBottom: '1px solid rgba(201,163,58,0.28)' }}
      >
        <div className="container-fluid">
          <Link href="/" className="navbar-brand text-warning fw-bold">
            RAJA VINDHU
          </Link>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className="small text-light">Hello, <b>{name.split(' ')[0]}</b></span>
            <Link href="/products" className="nav-link text-light"><i className="fa fa-store me-1" />Shop</Link>
            <Link href="/cart" className="nav-link text-light"><i className="fa fa-shopping-cart me-1" />Cart</Link>
            <Link href="/MemDashBoard" className="nav-link text-light"><i className="fa fa-home me-1" />Dashboard</Link>
            <Link href="/MemProfile" className="nav-link text-light"><i className="fa fa-user me-1" />Profile</Link>
            <Link href="/MemAddress" className="nav-link text-light"><i className="fa fa-map-marker-alt me-1" />Addresses</Link>
            <Link href="/MemOrders" className="nav-link text-light"><i className="fa fa-box me-1" />Orders</Link>
            <Link href="/MemPayments" className="nav-link text-light"><i className="fa fa-credit-card me-1" />Payments</Link>
            <button type="button" onClick={handleLogout} className="btn btn-sm btn-outline-warning">
              <i className="fa fa-sign-out-alt me-1" />Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="container py-4">
        <h3 className="mb-4" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>{title}</h3>
        {children}
      </main>
    </div>
  );
}
