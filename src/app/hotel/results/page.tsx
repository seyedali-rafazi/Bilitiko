import { Suspense } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { HotelResultsClient } from '@/features/hotels';

export default function HotelResultsPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="در حال جستجوی هتل‌ها" />}>
      <HotelResultsClient />
    </Suspense>
  );
}
