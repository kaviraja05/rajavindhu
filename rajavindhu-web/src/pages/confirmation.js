import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { callRetailApi } from '../lib/api';
import { calcTotals, getBag, getDelivery } from '../lib/cart';

export default function ConfirmationPage() {
  const [orderId, setOrderId] = useState('');
  const [bag, setBag] = useState([]);
  const [delivery, setDelivery] = useState({});
  const [payment, setPayment] = useState({});
  const [saveStatus, setSaveStatus] = useState('Saving order...');

  useEffect(() => {
    const items = getBag();
    const del = getDelivery();
    let pay = {};
    try {
      pay = JSON.parse(localStorage.getItem('paymentDetails') || '{}');
    } catch {}
    setBag(items);
    setDelivery(del);
    setPayment(pay);

    const id = `RV${Date.now()}`;
    setOrderId(id);

    if (!items.length) {
      setSaveStatus('No cart items found.');
      return;
    }

    const totals = calcTotals(items);
    const payload = {
      OrderId: id,
      PaymentMethod: pay.PaymentMethod || 'Razorpay',
      OrderMode: del.mode || 'Standard',
      CustomerName: del.name || '',
      CustomerAddress: `${del.address || ''}, ${del.city || ''} - ${del.pin || ''}`,
      SubTotal: totals.subTotal,
      GSTLabel: 'GST',
      GST: totals.gst,
      TotalAmount: totals.total,
      Lines: items.map((i) => ({
        ProductCode: i.SKU || '',
        ItemCode: i.PId || i.SKU || '',
        Name: i.Name || '',
        Qty: Number(i.Qty || 1),
        Rate: Number(i.Price || 0),
        GSTRate: Number(i.GSTRate || 5),
        GSTAmount: Number(((Number(i.Price || 0) * Number(i.Qty || 1) * Number(i.GSTRate || 5)) / 100).toFixed(2)),
        Amount: Number((Number(i.Price || 0) * Number(i.Qty || 1)).toFixed(2))
      }))
    };

    callRetailApi('RVOrder', {}, payload)
      .then(() => setSaveStatus('Order saved successfully.'))
      .catch((err) => setSaveStatus(`Order save note: ${err.message}`));
  }, []);

  const totals = calcTotals(bag);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Order Confirmation — RajaVindhu</title>
      </Head>

      <StoreHeader />

      <main className="container py-5" style={{ maxWidth: 740 }}>
        <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
          <h2 className="fw-bold mb-2" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>
            Order Confirmation
          </h2>
          <p className="small text-warning mb-3">{saveStatus}</p>
          <p className="mb-1"><strong>Order ID:</strong> {orderId}</p>
          <p className="mb-1"><strong>Customer:</strong> {delivery.name} ({delivery.phone})</p>
          <p className="mb-3"><strong>Payment ID:</strong> {payment.RazorpayPaymentId || '—'}</p>

          <hr />
          <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
            <span>Total Paid</span>
            <span style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>₹{totals.total.toFixed(2)}</span>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <Link href="/MemOrders" className="btn btn-warning fw-semibold">View My Orders</Link>
            <Link href="/InvoiceNote" className="btn btn-outline-light">View Invoice</Link>
            <Link href="/products" className="btn btn-outline-warning">Continue Shopping</Link>
          </div>
        </div>
      </main>

      <StoreFooter />
    </div>
  );
}
