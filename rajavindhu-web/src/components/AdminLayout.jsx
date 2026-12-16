import Link from 'next/link';
import { useRouter } from 'next/router';

const NAV_ITEMS = [
  { href: '/Admin/Dashboard', label: 'Dashboard', icon: 'fa-tachometer-alt' },
  { href: '/Admin/Products', label: 'Products', icon: 'fa-box-open' },
  { href: '/Admin/WHList', label: 'Warehouses', icon: 'fa-warehouse' },
  { href: '/Admin/StockInward', label: 'Stock Inward / GRN', icon: 'fa-arrow-down' },
  { href: '/Admin/StockAdjustment', label: 'Stock Adjustment', icon: 'fa-sliders-h' },
  { href: '/Admin/StockLevel', label: 'Stock Level', icon: 'fa-cubes' },
  { href: '/Admin/StockMovementRpt', label: 'Stock Movement', icon: 'fa-exchange-alt' },
  { href: '/Admin/SalesReport', label: 'Sales Report', icon: 'fa-chart-line' },
  { href: '/Admin/PaymentReport', label: 'Payment Report', icon: 'fa-credit-card' },
  { href: '/Admin/CustomerReport', label: 'Customer Report', icon: 'fa-users' }
];

export default function AdminLayout({ title = 'Admin Dashboard', children }) {
  const router = useRouter();

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <aside
        style={{
          width: 250,
          background: 'var(--rv-green-deep, #03140b)',
          borderRight: '1px solid rgba(201,163,58,0.25)',
          padding: '1.25rem 1rem',
          flexShrink: 0
        }}
      >
        <div className="mb-4 pb-3" style={{ borderBottom: '1px solid rgba(201,163,58,0.2)' }}>
          <Link href="/Admin/Dashboard" className="text-decoration-none">
            <div className="fw-bold fs-5" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>RAJA VINDHU</div>
            <div className="small text-muted">Admin Portal</div>
          </Link>
        </div>

        <ul className="nav flex-column gap-1">
          {NAV_ITEMS.map((item) => {
            const active = router.pathname === item.href;
            return (
              <li className="nav-item" key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link rounded px-3 py-2 d-flex align-items-center gap-2 ${
                    active ? 'fw-semibold' : 'text-light'
                  }`}
                  style={active ? { background: 'var(--rv-gold, #c9a33a)', color: '#102014' } : {}}
                >
                  <i className={`fa ${item.icon}`} style={{ width: 18 }} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(201,163,58,0.2)' }}>
          <Link href="/" className="btn btn-sm btn-outline-warning w-100 mb-2">
            View Storefront
          </Link>
          <Link href="/Admin/Login" className="btn btn-sm btn-outline-light w-100">
            Admin Login
          </Link>
        </div>
      </aside>

      <div className="flex-grow-1 p-4" style={{ overflowX: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center mb-4 pb-2" style={{ borderBottom: '1px solid rgba(201,163,58,0.2)' }}>
          <h3 className="m-0" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>{title}</h3>
          <span className="small text-light">RajaVindhu Admin</span>
        </div>
        {children}
      </div>
    </div>
  );
}
