import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminWHListPage() {
  return (
    <>
      <Head><title>Warehouses — RajaVindhu</title></Head>
      <AdminDataReport title="Warehouse List" action="GetWHList" defaultParams={{ Action: 'List' }} />
    </>
  );
}
