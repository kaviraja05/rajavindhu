import Head from 'next/head';
import { useEffect, useState } from 'react';
import AccountLayout from '../components/AccountLayout';
import { callRetailApi } from '../lib/api';

export default function EditProfilePage() {
  const [form, setForm] = useState({ IDNo: '', Name: '', Email: '', Address: '', City: '', State: '', PinCode: '', Password: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const mobile = sessionStorage.getItem('LoginMobile') || '';
    const otp = sessionStorage.getItem('LoginOTP') || '';
    if (!mobile) return;
    callRetailApi('MemLogin', { Action: 'Login', UserName: mobile, Password: otp })
      .then((res) => {
        const u = res?.Table?.[0];
        if (u) {
          setForm({
            IDNo: u.RegId || u.IDNo || '',
            Name: u.Name || '',
            Email: u.Email || '',
            Address: u.Address || '',
            City: u.City || '',
            State: u.State || '',
            PinCode: u.PinCode || '',
            Password: ''
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await callRetailApi('ProfileUpdate', { Action: 'Update', ...form });
      setMsg(res?.Table?.[0]?.Res || 'Profile updated.');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <AccountLayout title="Edit Profile">
      <Head><title>Edit Profile — RajaVindhu</title></Head>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={handleSave} className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', maxWidth: 640 }}>
        {['Name', 'Email', 'Address', 'City', 'State', 'PinCode', 'Password'].map((field) => (
          <div className="mb-3" key={field}>
            <label className="form-label">{field}</label>
            <input
              type={field === 'Password' ? 'password' : 'text'}
              className="form-control"
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          </div>
        ))}
        <button type="submit" className="btn btn-warning fw-semibold">Save Changes</button>
      </form>
    </AccountLayout>
  );
}
