import { PageSkeleton } from '@/components/ui/Loading';

export default function AdminLoading() {
  return <PageSkeleton cardCount={2} listCount={4} />;
}
