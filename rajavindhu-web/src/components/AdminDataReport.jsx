import { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { callRetailApi } from '../lib/api';

function formatDate(d) {
  return d.toISOString().slice(0, 10);
}

export default function AdminDataReport({ title, action, defaultParams = {}, autoLoad = true }) {
  const hasDateParams = Object.prototype.hasOwnProperty.call(defaultParams, 'FromDate');
  const today = new Date();
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [fromDate, setFromDate] = useState(defaultParams.FromDate || (hasDateParams ? formatDate(monthAgo) : ''));
  const [toDate, setToDate] = useState(defaultParams.ToDate || (hasDateParams ? formatDate(today) : ''));
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(autoLoad);
  const [error, setError] = useState('');

  const loadData = (fDate = fromDate, tDate = toDate) => {
    setLoading(true);
    setError('');
    const params = { ...defaultParams };
    if (hasDateParams) {
      params.FromDate = fDate;
      params.ToDate = tDate;
    }
    callRetailApi(action, params)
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
      <div className="mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span className="small text-muted">Records: {rows.length}</span>
        <div className="d-flex flex-wrap align-items-center gap-2">
          {hasDateParams && (
            <>
              <input
                type="date"
                className="form-control form-control-sm"
                style={{ width: 150 }}
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
              <input
                type="date"
                className="form-control form-control-sm"
                style={{ width: 150 }}
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </>
          )}
          <button type="button" onClick={() => loadData(fromDate, toDate)} className="btn btn-sm btn-warning fw-semibold">
            {hasDateParams ? 'Filter / Refresh' : 'Refresh'}
          </button>
        </div>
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
