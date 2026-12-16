import Head from 'next/head';
import AdminDataReport from '../../components/AdminDataReport';

export default function AdminCustomerReportPage() {
  return (
    <>
      <Head><title>Customer Report — RajaVindhu</title></Head>
      <AdminDataReport
        title="Customer Report"
        action="GetCustomers"
        defaultParams={{ FromDate: '', ToDate: '', CustomerId: '', Name: '', Mobile: '', Email: '', Pincode: '', City: '', State: '', Status: '' }}
      />
    </>
  );
}
