import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminStockLevelPage() {
  return (
    <>
      <Head><title>Stock Level — RajaVindhu</title></Head>
      <AdminDataReport title="Stock Level" action="RVStockLevel" defaultParams={{ Action: 'List', FCode: '', FromDate: '', ToDate: '' }} />
    </>
  );
}
