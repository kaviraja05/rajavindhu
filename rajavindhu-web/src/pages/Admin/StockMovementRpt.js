import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminStockMovementPage() {
  return (
    <>
      <Head><title>Stock Movement — RajaVindhu</title></Head>
      <AdminDataReport title="Stock Movement Report" action="RVStockMovement" defaultParams={{ Action: 'List', FCode: '', SKU: '', FromDate: '', ToDate: '' }} />
    </>
  );
}
