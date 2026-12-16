import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminSalesReportPage() {
  return (
    <>
      <Head><title>Sales Report — RajaVindhu</title></Head>
      <AdminDataReport
        title="Sales Report"
        action="RVRepurchaseReport"
        defaultParams={{ Action: 'List', FromDate: '', ToDate: '', InvNo: '', OrdNo: '', Name: '', Mobile: '', Email: '', PinCode: '', SKU: '', MOP: '', Status: '' }}
      />
    </>
  );
}
