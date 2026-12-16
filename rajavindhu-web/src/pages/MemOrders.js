import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import AccountLayout from '../components/AccountLayout';
import { callRetailApi } from '../lib/api';

export default function MemOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const mobile = sessionStorage.getItem('LoginMobile') || '';
    if (!mobile) return;
    callRetailApi('MemOrders', { Action: 'List', Mobile: mobile, FromDate: '', ToDate: '' })
      .then((res) => setOrders(res?.Table || []))
      .catch(() => {});
  }, []);

  return (
    <AccountLayout title="My Orders">
      <Head><title>My Orders — RajaVindhu</title></Head>
      <div className="table-responsive rounded-3 p-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
        <table className="table table-dark table-borderless align-middle mb-0">
          <thead>
            <tr className="text-warning">
              <th>Order / Bill No</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, idx) => (
              <tr key={idx}>
                <td>{o.BillNo || o.OrderId || o.InvNo || '—'}</td>
                <td>{o.OrderDate || o.BillDate || '—'}</td>
                <td>₹{o.NetAmount || o.TotalAmount || o.Amount || 0}</td>
                <td>{o.Status || o.OrderStatus || 'Placed'}</td>
                <td><Link href="/InvoiceNote" className="btn btn-sm btn-outline-warning">Invoice</Link></td>
              </tr>
            ))}
            {!orders.length && (
              <tr><td colSpan={5} className="text-center py-4 small">No orders found (sign in with your mobile first).</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AccountLayout>
  );
}
