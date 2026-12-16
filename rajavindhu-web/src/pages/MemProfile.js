import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import AccountLayout from '../components/AccountLayout';
import { callRetailApi } from '../lib/api';

export default function MemProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const mobile = sessionStorage.getItem('LoginMobile') || '';
    const otp = sessionStorage.getItem('LoginOTP') || '';
    if (!mobile) return;
    callRetailApi('MemLogin', { Action: 'Login', UserName: mobile, Password: otp })
      .then((res) => setProfile(res?.Table?.[0] || null))
      .catch(() => {});
  }, []);

  return (
    <AccountLayout title="My Profile">
      <Head><title>My Profile — RajaVindhu</title></Head>
      <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', maxWidth: 640 }}>
        {profile ? (
          <>
            <p><strong>Name:</strong> {profile.Name}</p>
            <p><strong>Mobile:</strong> {profile.Mobile}</p>
            <p><strong>Email:</strong> {profile.Email || '—'}</p>
            <p><strong>Address:</strong> {profile.Address || '—'}</p>
          </>
        ) : (
          <p className="small">Sign in via <Link href="/Login" className="text-warning">Customer Login</Link> to load your profile.</p>
        )}
        <div className="d-flex gap-2 mt-3">
          <Link href="/EditProfile" className="btn btn-warning fw-semibold">Edit Profile</Link>
          <Link href="/MemAddress" className="btn btn-outline-light">Manage Addresses</Link>
        </div>
      </div>
    </AccountLayout>
  );
}
