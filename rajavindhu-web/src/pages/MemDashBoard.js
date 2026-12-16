import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import AccountLayout from '../components/AccountLayout';
import { callRetailApi } from '../lib/api';

export default function MemDashBoardPage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const mobile = sessionStorage.getItem('LoginMobile') || '';
    const otp = sessionStorage.getItem('LoginOTP') || '';
    if (!mobile) return;
    callRetailApi('MemLogin', { Action: 'Login', UserName: mobile, Password: otp })
      .then((res) => setProfile(res?.Table?.[0] || null))
      .catch(() => {});
  }, []);

  const cards = [
    { href: '/MemProfile', title: 'My Profile', desc: 'View & edit your profile details', icon: 'fa-user' },
    { href: '/MemOrders', title: 'My Orders', desc: 'Track & review past orders', icon: 'fa-box' },
    { href: '/MemAddress', title: 'Addresses', desc: 'Manage saved delivery addresses', icon: 'fa-map-marker-alt' },
    { href: '/MemPayments', title: 'Payments', desc: 'Manage saved payment options', icon: 'fa-credit-card' }
  ];

  return (
    <AccountLayout title="Customer Dashboard">
      <Head><title>Dashboard — RajaVindhu</title></Head>
      {profile && (
        <div className="p-3 rounded-3 mb-4" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
          Welcome back, <strong>{profile.Name}</strong> ({profile.Mobile})
        </div>
      )}
      <div className="row g-4">
        {cards.map((c) => (
          <div className="col-sm-6 col-lg-3" key={c.href}>
            <Link href={c.href} className="text-decoration-none">
              <div className="p-4 rounded-3 h-100 text-center" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.3)', color: 'var(--rv-cream, #f6eedb)' }}>
                <i className={`fa ${c.icon} fa-2x mb-3`} style={{ color: 'var(--rv-gold-2, #e6c86a)' }} />
                <h5>{c.title}</h5>
                <p className="small opacity-75 mb-0">{c.desc}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </AccountLayout>
  );
}
