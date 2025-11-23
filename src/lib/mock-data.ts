import type { Marathon } from '@/lib/types';

const futureDate = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

export const MOCK_MARATHONS: Marathon[] = [
  {
    id: 'seoul-grand-marathon-2024',
    title: 'Seoul Grand Marathon',
    date: futureDate(30),
    location: 'Seoul',
    distances: [10, 21, 42],
    difficulty: 'NORMAL',
    courseImageUrl: 'https://picsum.photos/seed/course1/600/400',
    organizer: 'Seoul Metropolitan Government',
    tags: ['Flat Course', 'Good for PB'],
  },
  {
    id: 'busan-beach-run-2024',
    title: 'Busan Beach Run',
    date: futureDate(45),
    location: 'Busan',
    distances: [5, 10],
    difficulty: 'EASY',
    courseImageUrl: 'https://picsum.photos/seed/course5/600/400',
    organizer: 'Busan Running Club',
    tags: ['Scenic Route'],
  },
  {
    id: 'dmz-peace-marathon-2024',
    title: 'DMZ Peace Marathon',
    date: futureDate(60),
    location: 'Gyeonggi',
    distances: [10, 21],
    difficulty: 'HARD',
    courseImageUrl: 'https://picsum.photos/seed/course2/600/400',
    organizer: 'Korea Tourism Organization',
    tags: ['Hilly Course'],
  },
  {
    id: 'jeju-international-marathon-2024',
    title: 'Jeju International Marathon',
    date: futureDate(75),
    location: 'Jeju',
    distances: [10, 21, 42],
    difficulty: 'NORMAL',
    courseImageUrl: 'https://picsum.photos/seed/course3/600/400',
    organizer: 'Jeju Tourism Association',
    tags: ['Coastal Views'],
  },
  {
    id: 'gyeongju-cherry-marathon-2025',
    title: 'Gyeongju Cherry Marathon',
    date: futureDate(180),
    location: 'Gyeongju',
    distances: [5, 10, 21],
    difficulty: 'EASY',
    courseImageUrl: 'https://picsum.photos/seed/course4/600/400',
    organizer: 'Gyeongju City',
    tags: ['Spring Race', 'Historical Sites'],
  },
  {
    id: 'seoul-beginners-fun-run-2024',
    title: 'Seoul Beginners Fun Run',
    date: futureDate(20),
    location: 'Seoul',
    distances: [5],
    difficulty: 'EASY',
    courseImageUrl: 'https://picsum.photos/seed/funrun/600/400',
    organizer: 'Seoul Running Beginners',
    tags: ['First Timers Welcome'],
  },
  {
    id: 'gangwon-mountain-challenge-2024',
    title: 'Gangwon Mountain Challenge',
    date: futureDate(90),
    location: 'Gangwon',
    distances: [21, 42],
    difficulty: 'HARD',
    courseImageUrl: 'https://picsum.photos/seed/mountain/600/400',
    organizer: 'Mountain Sports Federation',
    tags: ['Trail Running', 'Challenging Climb'],
  },
  {
    id: 'incheon-bridge-marathon-2024',
    title: 'Incheon Bridge Marathon',
    date: futureDate(50),
    location: 'Incheon',
    distances: [10, 42],
    difficulty: 'NORMAL',
    courseImageUrl: 'https://picsum.photos/seed/bridge/600/400',
    organizer: 'Incheon City',
    tags: ['Unique Course'],
  },
];

export const REGIONS = ['Seoul', 'Busan', 'Gyeonggi', 'Jeju', 'Gyeongju', 'Gangwon', 'Incheon'];
export const DISTANCES = [5, 10, 21, 42];
