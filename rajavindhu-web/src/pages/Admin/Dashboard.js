import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminDashboardPage() {
  return (
    <>
      <Head><title>Admin Dashboard — RajaVindhu</title></Head>
      <AdminDataReport
        title="Admin Dashboard"
        action="RVRepurchaseReport"
        defaultParams={{ Action: 'List', FromDate: '', ToDate: '', InvNo: '', OrdNo: '', Name: '', Mobile: '', Email: '', PinCode: '', SKU: '', MOP: '', Status: '' }}
      />
    </>
  );
}
