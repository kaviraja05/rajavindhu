import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { callRetailApi } from '../lib/api';

export default function OtpPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const m = sessionStorage.getItem('LoginMobile') || '';
      if (!m) {
        router.replace('/Login');
        return;
      }
      setMobile(m);
    } catch {}
  }, [router]);

  const handleVerify = async (e) => {
    e.preventDefault();
    const expected = sessionStorage.getItem('LoginOTP') || '';
    if (otpInput.trim() !== expected) {
      setError('Invalid OTP. Please try again.');
      return;
    }
    try {
      const res = await callRetailApi('MemLogin', {
        Action: 'Login',
        UserName: mobile,
        Password: expected
      });
      const user = res?.Table?.[0];
      if (user) {
        sessionStorage.setItem('LoginRegId', user.RegId || '');
        sessionStorage.setItem('LoginMobile', user.Mobile || mobile);
        sessionStorage.setItem('LoginName', user.Name || '');
        sessionStorage.setItem('LoginEmail', user.Email || '');
      }
      router.push('/MemDashBoard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>OTP Verification — RajaVindhu</title>
      </Head>
      <StoreHeader activePage="account" />
      <main className="container py-5" style={{ maxWidth: 440 }}>
        <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
          <h3 className="fw-bold mb-2" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Verify OTP</h3>
          <p className="small mb-3">Enter the OTP sent to <strong>{mobile}</strong></p>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={handleVerify}>
            <div className="mb-3">
              <input
                type="text"
                maxLength={6}
                className="form-control"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="6-digit OTP"
                required
              />
            </div>
            <button type="submit" className="btn w-100 fw-bold mb-2" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}>
              Verify &amp; Continue
            </button>
          </form>
          <div className="small text-center mt-2">
            <Link href="/Login" className="text-warning text-decoration-none">Change Mobile Number</Link>
          </div>
        </div>
      </main>
      <StoreFooter />
    </div>
  );
}
