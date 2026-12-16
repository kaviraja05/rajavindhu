import Head from 'next/head';
import Link from 'next/link';
import AccountLayout from '../components/AccountLayout';

export default function MemAddNewAddressPage() {
  return (
    <AccountLayout title="Add New Address">
      <Head><title>Add New Address — RajaVindhu</title></Head>
      <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', maxWidth: 600 }}>
        <div className="mb-3"><label className="form-label">Full Name</label><input className="form-control" /></div>
        <div className="mb-3"><label className="form-label">Mobile</label><input className="form-control" /></div>
        <div className="mb-3"><label className="form-label">Address</label><textarea className="form-control" rows={3} /></div>
        <div className="mb-3"><label className="form-label">PIN Code</label><input className="form-control" /></div>
        <Link href="/MemAddress" className="btn btn-warning fw-semibold">Back to Addresses</Link>
      </div>
    </AccountLayout>
  );
}
