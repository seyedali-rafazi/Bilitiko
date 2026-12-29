import { Suspense } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { TransportResultsClient } from '@/features/transport';

export default function TrainResultsPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="در حال جستجو" />}>
      <TransportResultsClient type="train" />
    </Suspense>
  );
}
