'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized training plans for runners.
 *
 * The flow takes into account the runner's chosen marathon, current running level, and desired goal to create a tailored training schedule.
 *
 * @interface PersonalizedTrainingPlanInput - Defines the input parameters for the training plan generation.
 * @interface PersonalizedTrainingPlanOutput - Defines the structure of the generated training plan.
 * @function generatePersonalizedTrainingPlan - The main function to trigger the training plan generation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';


const PersonalizedTrainingPlanInputSchema = z.object({
  marathonTitle: z.string().describe('The title of the marathon the runner is training for.'),
  runnerLevel: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']).describe('The current running level of the runner.'),
  goal: z.string().describe('The runner’s goal for the marathon (e.g., finish, improve time, achieve a personal best).'),
  goalDistance: z.number().describe('The distance of the marathon in kilometers (e.g., 10, 21, 42).'),
  preferredRegion: z.string().describe('The preferred region of the runner.'),
});

export type PersonalizedTrainingPlanInput = z.infer<typeof PersonalizedTrainingPlanInputSchema>;

const PersonalizedTrainingPlanOutputSchema = z.object({
  trainingPlan: z.string().describe('A detailed training plan tailored to the runner’s profile and marathon, including weekly schedules, workout types, and intensity levels.'),
});

export type PersonalizedTrainingPlanOutput = z.infer<typeof PersonalizedTrainingPlanOutputSchema>;

export async function generatePersonalizedTrainingPlan(
  input: PersonalizedTrainingPlanInput
): Promise<PersonalizedTrainingPlanOutput> {
  return personalizedTrainingPlanFlow(input);
}

const personalizedTrainingPlanPrompt = ai.definePrompt({
  name: 'personalizedTrainingPlanPrompt',
  input: {schema: PersonalizedTrainingPlanInputSchema},
  output: {schema: PersonalizedTrainingPlanOutputSchema},
  prompt: `You are an expert marathon coach who is good at generating training plans.

  Create a personalized training plan for a runner with the following characteristics:

  - Marathon: {{{marathonTitle}}} in {{{preferredRegion}}}
  - Running Level: {{{runnerLevel}}}
  - Goal: {{{goal}}} for a {{{goalDistance}}} km race

The training plan should include a detailed weekly schedule, specifying workout types (e.g., long runs, interval training, tempo runs, recovery runs),
intensity levels, and rest days. The plan should be designed to help the runner achieve their goal, taking into account their running level and the specific demands of the marathon.

Training Plan:
`,
});

const personalizedTrainingPlanFlow = ai.defineFlow(
  {
    name: 'personalizedTrainingPlanFlow',
    inputSchema: PersonalizedTrainingPlanInputSchema,
    outputSchema: PersonalizedTrainingPlanOutputSchema,
  },
  async input => {
    const {output} = await personalizedTrainingPlanPrompt(input);
    return output!;
  }
);
