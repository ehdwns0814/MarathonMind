'use client';

import type { Marathon } from '@/lib/types';
import { useUserPreferences } from '@/hooks/use-user-preferences';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import { MarathonCard } from '@/components/marathon-card';
import { MarathonDetailModal } from '@/components/marathon-detail-modal';
import { REGIONS, DISTANCES } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { ListFilter, X } from 'lucide-react';
import { Button } from './ui/button';

type Filter = {
  region: string | null;
  distance: number | null;
  date: string | null; // For simplicity, using string. Could be more complex.
};

export function DashboardClient({ allMarathons }: { allMarathons: Marathon[] }) {
  const router = useRouter();
  const { preferences, isOnboarded } = useUserPreferences();
  const [selectedMarathon, setSelectedMarathon] = useState<Marathon | null>(null);
  const [filters, setFilters] = useState<Filter>({ region: null, distance: null, date: null });

  useEffect(() => {
    // Show a loading indicator in a real app
    if (isOnboarded === false) {
      router.push('/onboarding');
    }
  }, [isOnboarded, router]);

  const filteredMarathons = useMemo(() => {
    return allMarathons.filter((marathon) => {
      if (filters.region && marathon.location !== filters.region) {
        return false;
      }
      if (filters.distance && !marathon.distances.includes(filters.distance)) {
        return false;
      }
      // Date filter logic would go here
      return true;
    });
  }, [allMarathons, filters]);
  
  const handleFilterChange = (type: keyof Filter, value: string | number | null) => {
    setFilters(prev => ({...prev, [type]: prev[type] === value ? null : value}));
  }
  
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  if (!isOnboarded) {
    // Render a loading state or skeleton screen
    return (
      <div className="flex h-full min-h-[50vh] items-center justify-center">
        <div className="text-center">
            <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Marathon Recommendations</h1>
        <p className="mt-2 text-muted-foreground">
          Discover races tailored just for you, {preferences?.level.toLowerCase()}.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
            <ListFilter className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-semibold">Filters</h3>
            {activeFilterCount > 0 && (
                 <Button variant="ghost" size="sm" onClick={() => setFilters({ region: null, distance: null, date: null })}>
                    <X className="mr-2 h-4 w-4" />
                    Clear ({activeFilterCount})
                </Button>
            )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Region:</span>
            {REGIONS.map(region => (
                <Badge key={region} variant={filters.region === region ? "default" : "secondary"} className="cursor-pointer" onClick={() => handleFilterChange('region', region)}>{region}</Badge>
            ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Distance:</span>
            {DISTANCES.map(dist => (
                 <Badge key={dist} variant={filters.distance === dist ? "default" : "secondary"} className="cursor-pointer" onClick={() => handleFilterChange('distance', dist)}>{dist}km</Badge>
            ))}
        </div>
      </div>

      {filteredMarathons.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMarathons.map((marathon) => (
            <MarathonCard
              key={marathon.id}
              marathon={marathon}
              preferences={preferences}
              onSelect={() => setSelectedMarathon(marathon)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-xl font-semibold tracking-tight">No Marathons Found</h3>
            <p className="mt-2 text-muted-foreground">Try adjusting your filters or check back later for new events.</p>
        </div>
      )}

      {selectedMarathon && (
        <MarathonDetailModal
          marathon={selectedMarathon}
          isOpen={!!selectedMarathon}
          onClose={() => setSelectedMarathon(null)}
        />
      )}
    </>
  );
}
