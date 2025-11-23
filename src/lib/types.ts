export type RunnerLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export type UserPreferences = {
  level: RunnerLevel;
  goalDistance: number;
  preferredRegion: string;
};

export type Marathon = {
  id: string;
  title: string;
  date: Date;
  location: string;
  distances: number[];
  difficulty: 'EASY' | 'NORMAL' | 'HARD';
  courseImageUrl: string;
  organizer: string;
  tags?: string[];
};
