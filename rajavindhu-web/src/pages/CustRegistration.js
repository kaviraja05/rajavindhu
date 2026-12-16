import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { callRetailApi } from '../lib/api';

export default function CustRegistrationPage() {
  const [form, setForm] = useState({ Name: '', Mobile: '', Email: '', Address: '', PinCode: '' });
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await callRetailApi('SignUpPlan', { Action: 'Register', ...form });
      setMsg(res?.Table?.[0]?.Res || 'Registration submitted.');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head><title>Customer Registration — RajaVindhu</title></Head>
      <StoreHeader activePage="account" />
      <main className="container py-5" style={{ maxWidth: 560 }}>
        <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
          <h3 className="fw-bold mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Customer Registration</h3>
          {msg && <div className="alert alert-info py-2">{msg}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input className="form-control" value={form.Name} onChange={(e) => setForm({ ...form, Name: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <input className="form-control" value={form.Mobile} onChange={(e) => setForm({ ...form, Mobile: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={form.Email} onChange={(e) => setForm({ ...form, Email: e.target.value })} />
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input className="form-control" value={form.Address} onChange={(e) => setForm({ ...form, Address: e.target.value })} />
            </div>
            <div className="mb-3">
              <label className="form-label">PIN Code</label>
              <input className="form-control" value={form.PinCode} onChange={(e) => setForm({ ...form, PinCode: e.target.value })} />
            </div>
            <button type="submit" className="btn w-100 fw-bold mb-3" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}>
              Register
            </button>
          </form>
          <div className="small text-center">
            <Link href="/Login" className="text-warning text-decoration-none">Already registered? Sign In</Link>
          </div>
        </div>
      </main>
      <StoreFooter />
    </div>
  );
}
