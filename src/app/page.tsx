import { MOCK_MARATHONS } from '@/lib/mock-data';
import { DashboardClient } from '@/components/dashboard-client';

export default async function DashboardPage() {
  // In a real app, this would be a fetch from Firestore.
  const marathons = MOCK_MARATHONS;

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <DashboardClient allMarathons={marathons} />
    </div>
  );
}
