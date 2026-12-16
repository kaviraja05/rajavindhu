import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminProductsPage() {
  return (
    <>
      <Head><title>Admin Products — RajaVindhu</title></Head>
      <AdminDataReport
        title="Products"
        action="RVProducts"
        defaultParams={{ Action: 'List', PCId: '0', PId: '0', PStatus: '0' }}
      />
    </>
  );
}
