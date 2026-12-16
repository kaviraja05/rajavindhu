import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function AdminMasterRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/Admin/Dashboard');
  }, [router]);
  return null;
}
