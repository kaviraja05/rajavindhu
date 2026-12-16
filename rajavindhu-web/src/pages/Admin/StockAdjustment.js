import Head from 'next/head';
import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { callRetailApi } from '../../lib/api';

export default function AdminStockAdjustmentPage() {
  const [form, setForm] = useState({ FCode: '', SKU: '', Qty: '', RefNo: '', Remarks: '' });
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await callRetailApi('RVStockInward', { Action: 'SaveAdjustment', ...form, SessId: '1', SessUser: 'Admin' });
      setMsg(res?.Table?.[0]?.Res || 'Stock adjustment saved.');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <AdminLayout title="Stock Adjustment">
      <Head><title>Stock Adjustment — RajaVindhu</title></Head>
      {msg && <div className="alert alert-info py-2">{msg}</div>}
      <form onSubmit={handleSubmit} className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', maxWidth: 620 }}>
        {['FCode', 'SKU', 'Qty', 'RefNo', 'Remarks'].map((k) => (
          <div className="mb-3" key={k}>
            <label className="form-label">{k}</label>
            <input className="form-control" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={k !== 'Remarks'} />
          </div>
        ))}
        <button type="submit" className="btn btn-warning fw-semibold">Save Adjustment</button>
      </form>
    </AdminLayout>
  );
}
