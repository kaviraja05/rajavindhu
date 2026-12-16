import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminPaymentReportPage() {
  return (
    <>
      <Head><title>Payment Report — RajaVindhu</title></Head>
      <AdminDataReport
        title="Payment Report"
        action="RVRepurchaseReport"
        defaultParams={{ Action: 'List', FromDate: '', ToDate: '', InvNo: '', OrdNo: '', Name: '', Mobile: '', Email: '', PinCode: '', SKU: '', MOP: '', Status: '' }}
      />
    </>
  );
}
