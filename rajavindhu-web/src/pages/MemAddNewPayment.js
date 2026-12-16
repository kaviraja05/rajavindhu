import Head from 'next/head';
import Link from 'next/link';
import AccountLayout from '../components/AccountLayout';

export default function MemAddNewPaymentPage() {
  return (
    <AccountLayout title="Add Payment Method">
      <Head><title>Add Payment — RajaVindhu</title></Head>
      <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', maxWidth: 500 }}>
        <p className="small">Payment methods are processed securely via Razorpay during checkout.</p>
        <Link href="/MemPayments" className="btn btn-warning fw-semibold">Back to Payments</Link>
      </div>
    </AccountLayout>
  );
}
