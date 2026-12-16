import Link from 'next/link';

export default function StoreFooter() {
  return (
    <footer
      className="mt-5 py-4"
      style={{
        background: 'var(--rv-green-deep, #03140b)',
        borderTop: '1px solid rgba(201,163,58,0.25)',
        color: 'var(--rv-cream, #f6eedb)'
      }}
    >
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h6 style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>RAJA VINDHU</h6>
            <p className="small mb-1">Royal Feasts, Ready in Minutes.</p>
            <p className="small mb-0">
              Email: <a href="mailto:care@rajavindhu.com" className="text-warning">care@rajavindhu.com</a>
            </p>
          </div>
          <div className="col-md-4">
            <h6 style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Shop &amp; Checkout</h6>
            <ul className="list-unstyled small mb-0">
              <li><Link href="/products" className="text-light text-decoration-none">Shop Products</Link></li>
              <li><Link href="/cart" className="text-light text-decoration-none">Shopping Cart</Link></li>
              <li><Link href="/delivery" className="text-light text-decoration-none">Delivery</Link></li>
              <li><Link href="/payment" className="text-light text-decoration-none">Payment</Link></li>
              <li><Link href="/MemOrders" className="text-light text-decoration-none">Track Orders</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Customer Care &amp; Policies</h6>
            <ul className="list-unstyled small mb-0">
              <li><Link href="/#about" className="text-light text-decoration-none">About Us</Link></li>
              <li><Link href="/#contact" className="text-light text-decoration-none">Contact &amp; Support</Link></li>
              <li><Link href="/#contact" className="text-light text-decoration-none">Shipping &amp; Refund Policy</Link></li>
              <li><Link href="/#contact" className="text-light text-decoration-none">Privacy &amp; Terms</Link></li>
              <li>
                <a href="https://wa.me/919247970511" target="_blank" rel="noreferrer" className="text-success text-decoration-none">
                  WhatsApp Support (+91 92479 70511)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center small mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          © 2026 RajaVindhu. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
