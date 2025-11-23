'use client';

import Image from 'next/image';
import { formatDistanceToNowStrict } from 'date-fns';
import { Calendar, MapPin, Tag, Medal, Star } from 'lucide-react';

import type { Marathon, UserPreferences } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface MarathonCardProps {
  marathon: Marathon;
  preferences: UserPreferences | null;
  onSelect: () => void;
}

export function MarathonCard({ marathon, preferences, onSelect }: MarathonCardProps) {
  const isRecommendedRegion = preferences?.preferredRegion === marathon.location;
  const isRecommendedDistance = preferences?.goalDistance && marathon.distances.includes(preferences.goalDistance);
  const isBeginnerFriendly = preferences?.level === 'BEGINNER' && marathon.difficulty === 'EASY';

  const dDay = formatDistanceToNowStrict(marathon.date, { addSuffix: true });

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-transform duration-200 hover:scale-[1.02] hover:shadow-xl">
      <div className="relative">
        <Image
          src={marathon.courseImageUrl}
          alt={`Course map for ${marathon.title}`}
          width={600}
          height={400}
          className="h-48 w-full object-cover"
          data-ai-hint="marathon course"
        />
        <div className="absolute top-2 left-2 space-y-1">
            {isRecommendedRegion && <Badge variant="default" className="bg-accent text-accent-foreground"><Star className="mr-1 h-3 w-3" /> Recommended</Badge>}
            {isBeginnerFriendly && <Badge variant="default" className="bg-green-500 text-white"><Medal className="mr-1 h-3 w-3" /> Beginner Friendly</Badge>}
        </div>
      </div>
      <CardHeader>
        <CardTitle className="truncate text-xl font-bold">{marathon.title}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <MapPin className="h-4 w-4" /> {marathon.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>{marathon.date.toLocaleDateString()} ({dDay})</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag className="mr-1 h-4 w-4 text-muted-foreground" />
          {marathon.distances.map((dist) => (
            <Badge key={dist} variant="outline">{dist}km</Badge>
          ))}
        </div>
        
      </CardContent>
      <CardFooter>
        <Button onClick={onSelect} className="w-full">View Details</Button>
      </CardFooter>
    </Card>
  );
}
