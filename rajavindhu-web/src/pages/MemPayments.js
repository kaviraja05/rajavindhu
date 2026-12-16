import Head from 'next/head';
import Link from 'next/link';
import AccountLayout from '../components/AccountLayout';

export default function MemPaymentsPage() {
  return (
    <AccountLayout title="Saved Payments">
      <Head><title>Saved Payments — RajaVindhu</title></Head>
      <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
        <p className="small mb-3">Saved payment preferences are managed via Razorpay at checkout.</p>
        <Link href="/MemAddNewPayment" className="btn btn-warning fw-semibold">Add New Payment Method</Link>
      </div>
    </AccountLayout>
  );
}
