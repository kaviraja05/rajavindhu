import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { callRetailApi } from '../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (mobile.replace(/\D/g, '').length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setLoading(true);
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    try {
      sessionStorage.setItem('LoginMobile', mobile);
      sessionStorage.setItem('LoginOTP', otp);
      const res = await callRetailApi('MemLogin', {
        Action: 'CheckMobile',
        UserName: mobile,
        Password: otp
      });
      const row = res?.Table?.[0];
      if (row?.Res === 'Success') {
        alert(`Your OTP is: ${otp}`);
        router.push('/OTP');
      } else {
        setError(row?.Err || 'Login check failed.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Sign In — RajaVindhu</title>
      </Head>
      <StoreHeader activePage="account" />

      <main className="container py-5" style={{ maxWidth: 460 }}>
        <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
          <h3 className="fw-bold mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Customer Sign In</h3>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={handleSignIn}>
            <div className="mb-3">
              <label className="form-label">10-Digit Mobile Number</label>
              <input
                type="tel"
                maxLength={10}
                className="form-control"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter mobile number"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn w-100 fw-bold mb-3"
              style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}
            >
              {loading ? 'Sending OTP...' : 'Continue'}
            </button>
          </form>
          <div className="small text-center">
            <Link href="/CustRegistration" className="text-warning text-decoration-none">
              New customer? Create an account
            </Link>
          </div>
        </div>
      </main>
      <StoreFooter />
    </div>
  );
}
