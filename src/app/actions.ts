'use server';

import { z } from 'zod';
import { generatePersonalizedTrainingPlan } from '@/ai/flows/personalized-training-plans';

const PlanSchema = z.object({
  marathonTitle: z.string(),
  runnerLevel: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']),
  goal: z.string().min(1, 'Goal is required'),
  goalDistance: z.coerce.number(),
  preferredRegion: z.string(),
});

export async function generatePlanAction(prevState: any, formData: FormData) {
  const validatedFields = PlanSchema.safeParse({
    marathonTitle: formData.get('marathonTitle'),
    runnerLevel: formData.get('runnerLevel'),
    goal: formData.get('goal'),
    goalDistance: formData.get('goalDistance'),
    preferredRegion: formData.get('preferredRegion'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generatePersonalizedTrainingPlan(validatedFields.data);
    return result;
  } catch (error) {
    console.error('Error generating training plan:', error);
    return {
      error: 'Failed to generate training plan. Please try again.',
    };
  }
}
