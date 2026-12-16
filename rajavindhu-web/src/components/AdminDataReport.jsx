import { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { callRetailApi } from '../lib/api';

export default function AdminDataReport({ title, action, defaultParams = {}, autoLoad = true }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(autoLoad);
  const [error, setError] = useState('');

  const loadData = () => {
    setLoading(true);
    setError('');
    callRetailApi(action, defaultParams)
      .then((res) => setRows(Array.isArray(res?.Table) ? res.Table : []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (autoLoad) loadData();
  }, [action]);

  const columns = rows.length ? Object.keys(rows[0]) : [];

  return (
    <AdminLayout title={title}>
      <div className="mb-3 d-flex justify-content-between align-items-center">
        <span className="small text-muted">Records: {rows.length}</span>
        <button type="button" onClick={loadData} className="btn btn-sm btn-warning fw-semibold">
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {loading && <div className="py-4 text-center">Loading {title}...</div>}

      {!loading && (
        <div className="table-responsive rounded-3 p-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
          <table className="table table-dark table-striped table-sm align-middle mb-0">
            <thead>
              <tr className="text-warning">
                {columns.map((c) => <th key={c}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((c) => <td key={c}>{String(row[c] ?? '')}</td>)}
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={Math.max(1, columns.length)} className="text-center py-4 small">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
