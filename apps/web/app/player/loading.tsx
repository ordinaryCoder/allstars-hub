import { PageSkeleton } from '@/components/ui/Loading';

export default function PlayerLoading() {
  return <PageSkeleton cardCount={1} listCount={3} />;
}
