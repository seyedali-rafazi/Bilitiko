import { Suspense } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { TransportResultsClient } from '@/features/transport';

export default function BusResultsPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="در حال جستجو" />}>
      <TransportResultsClient type="bus" />
    </Suspense>
  );
}
