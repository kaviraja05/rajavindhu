import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import AccountLayout from '../components/AccountLayout';
import { callRetailApi } from '../lib/api';

export default function MemAddressPage() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const mobile = sessionStorage.getItem('LoginMobile') || '';
    if (!mobile) return;
    callRetailApi('MemOrders', { Action: 'List', Mobile: mobile, FromDate: '', ToDate: '' })
      .then((res) => setRows(res?.Table || []))
      .catch(() => {});
  }, []);

  return (
    <AccountLayout title="My Addresses">
      <Head><title>My Addresses — RajaVindhu</title></Head>
      <div className="mb-3">
        <Link href="/MemAddNewAddress" className="btn btn-warning fw-semibold">+ Add New Address</Link>
      </div>
      <div className="row g-3">
        {rows.map((r, i) => (
          <div className="col-md-6" key={i}>
            <div className="p-3 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
              <strong>{r.CustomerName || r.Name || 'Saved Address'}</strong>
              <div className="small">{r.Address || r.CustomerAddress}</div>
            </div>
          </div>
        ))}
        {!rows.length && <div className="small opacity-75">No saved addresses found.</div>}
      </div>
    </AccountLayout>
  );
}
