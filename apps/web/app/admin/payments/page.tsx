import { requireRole } from '@/lib/dal';
import { AdminFeeLedger } from './_components/AdminFeeLedger';

export default async function AdminPaymentsPage() {
  await requireRole('admin');

  return <AdminFeeLedger />;
}
