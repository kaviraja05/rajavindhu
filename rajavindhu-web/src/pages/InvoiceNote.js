import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { calcTotals, getBag, getDelivery } from '../lib/cart';

export default function InvoiceNotePage() {
  const [bag, setBag] = useState([]);
  const [delivery, setDelivery] = useState({});

  useEffect(() => {
    setBag(getBag());
    setDelivery(getDelivery());
  }, []);

  const totals = calcTotals(bag);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head><title>Invoice — RajaVindhu</title></Head>
      <StoreHeader />
      <main className="container py-5" style={{ maxWidth: 800 }}>
        <div className="p-4 rounded-3" style={{ background: '#f6eedb', color: '#102014' }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="fw-bold m-0">RAJA VINDHU — Tax Invoice</h3>
            <button type="button" onClick={() => window.print()} className="btn btn-sm btn-dark">Print Invoice</button>
          </div>
          <p className="small mb-3">
            <strong>Billed To:</strong> {delivery.name || 'Customer'} ({delivery.phone || ''})<br />
            {delivery.address || ''} {delivery.city || ''} {delivery.pin || ''}
          </p>
          <table className="table table-bordered table-sm">
            <thead>
              <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
            </thead>
            <tbody>
              {bag.map((i, idx) => (
                <tr key={idx}>
                  <td>{i.Name}</td>
                  <td>{i.Qty}</td>
                  <td>₹{Number(i.Price || 0).toFixed(2)}</td>
                  <td>₹{(Number(i.Price || 0) * Number(i.Qty || 1)).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-end fw-bold">
            Subtotal: ₹{totals.subTotal.toFixed(2)} | GST: ₹{totals.gst.toFixed(2)} | Total: ₹{totals.total.toFixed(2)}
          </div>
        </div>
        <div className="mt-3">
          <Link href="/MemOrders" className="btn btn-outline-warning">Back to Orders</Link>
        </div>
      </main>
      <StoreFooter />
    </div>
  );
}
