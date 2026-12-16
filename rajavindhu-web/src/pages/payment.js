import Head from 'next/head';
import Script from 'next/script';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';
import { calcTotals, getBag, getDelivery } from '../lib/cart';

export default function PaymentPage() {
  const router = useRouter();
  const [bag, setBag] = useState([]);
  const [delivery, setDelivery] = useState({});
  const [status, setStatus] = useState('');

  useEffect(() => {
    setBag(getBag());
    setDelivery(getDelivery());
  }, []);

  const totals = calcTotals(bag);

  const handlePayNow = () => {
    if (!bag.length) {
      setStatus('Your cart is empty.');
      return;
    }
    if (typeof window.Razorpay === 'undefined') {
      setStatus('Razorpay Checkout failed to load.');
      return;
    }
    const options = {
      key: 'rzp_test_TOfjccXuv7nXe4',
      amount: Math.round(totals.total * 100),
      currency: 'INR',
      name: 'Rajavindhu',
      description: 'Rajavindhu Order Payment',
      prefill: {
        name: delivery.name || '',
        contact: delivery.phone || ''
      },
      handler: function (response) {
        const payData = {
          RazorpayPaymentId: response.razorpay_payment_id || '',
          RazorpayOrderId: response.razorpay_order_id || '',
          RazorpaySignature: response.razorpay_signature || '',
          PaymentMethod: 'Razorpay',
          PaymentStatus: 'Paid'
        };
        try {
          localStorage.setItem('paymentDetails', JSON.stringify(payData));
        } catch {}
        router.push('/confirmation');
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (resp) => {
      setStatus(resp?.error?.description || 'Payment failed');
    });
    rzp.open();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>Payment — RajaVindhu</title>
      </Head>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      <StoreHeader />

      <main className="container py-5" style={{ maxWidth: 680 }}>
        <h2 className="fw-bold mb-4" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Payment</h2>
        {status && <div className="alert alert-danger">{status}</div>}

        <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.3)' }}>
          <h5 className="mb-3">Deliver To</h5>
          <p className="small mb-3">
            {delivery.name} ({delivery.phone})<br />
            {delivery.address}, {delivery.city} - {delivery.pin}
          </p>
          <hr />
          <div className="d-flex justify-content-between mb-2">
            <span>Items ({bag.length})</span>
            <span>₹{totals.subTotal.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>GST</span>
            <span>₹{totals.gst.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between fs-5 fw-bold mb-4">
            <span>Total Payable</span>
            <span style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>₹{totals.total.toFixed(2)}</span>
          </div>

          <div className="d-flex justify-content-between">
            <Link href="/delivery" className="btn btn-outline-warning">Back to Delivery</Link>
            <button type="button" onClick={handlePayNow} className="btn fw-bold px-4" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}>
              Pay Now with Razorpay
            </button>
          </div>
        </div>
      </main>

      <StoreFooter />
    </div>
  );
}
