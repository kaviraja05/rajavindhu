import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { getDelivery, saveDelivery } from '../lib/cart';

export default function DeliveryPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pin: '', mode: 'Standard' });
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = getDelivery();
    if (saved && Object.keys(saved).length) {
      setForm((prev) => ({ ...prev, ...saved }));
    }
  }, []);

  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    saveDelivery(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 10 || !form.address.trim() || !form.city.trim() || !/^\d{6}$/.test(form.pin.trim())) {
      setError('Please enter valid Name, 10-digit Mobile, Address, City, and 6-digit PIN Code.');
      return;
    }
    saveDelivery(form);
    router.push('/payment');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Delivery Details — RajaVindhu</title>
      </Head>

      <StoreHeader />

      <main className="container py-5" style={{ maxWidth: 680 }}>
        <h2 className="fw-bold mb-4" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Delivery Address</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit} className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.3)' }}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Mobile Number</label>
            <input name="phone" className="form-control" value={form.phone} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Delivery Address</label>
            <textarea name="address" className="form-control" rows={3} value={form.address} onChange={handleChange} required />
          </div>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label">City</label>
              <input name="city" className="form-control" value={form.city} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">PIN Code</label>
              <input name="pin" className="form-control" value={form.pin} onChange={handleChange} required />
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <Link href="/cart" className="btn btn-outline-warning">Back to Cart</Link>
            <button type="submit" className="btn fw-bold px-4" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}>
              Continue to Payment
            </button>
          </div>
        </form>
      </main>

      <StoreFooter />
    </div>
  );
}
