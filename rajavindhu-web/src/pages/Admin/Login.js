import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/Admin/Dashboard');
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head><title>Admin Login — RajaVindhu</title></Head>
      <div className="p-4 rounded-3" style={{ width: '100%', maxWidth: 420, background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
        <h3 className="fw-bold mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Admin Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn w-100 fw-bold mb-2" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014' }}>
            Sign In to Admin
          </button>
        </form>
        <div className="small text-center mt-2">
          <Link href="/" className="text-warning text-decoration-none">Back to Storefront</Link>
        </div>
      </div>
    </div>
  );
}
