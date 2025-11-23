'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Rocket } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserPreferences } from '@/hooks/use-user-preferences';
import { REGIONS } from '@/lib/mock-data';
import type { RunnerLevel } from '@/lib/types';

const OnboardingFormSchema = z.object({
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], {
    required_error: 'Please select your running level.',
  }),
  goalDistance: z.number().min(5).max(42),
  preferredRegion: z.string({
    required_error: 'Please select your preferred region.',
  }),
});

type OnboardingFormValues = z.infer<typeof OnboardingFormSchema>;

const levelDescriptions: Record<RunnerLevel, string> = {
    BEGINNER: "Just starting out or run occasionally.",
    INTERMEDIATE: "Comfortable with regular runs and 10K+ distances.",
    ADVANCED: "Experienced runner aiming for performance.",
}

export function OnboardingForm() {
  const router = useRouter();
  const { setPreferences } = useUserPreferences();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(OnboardingFormSchema),
    defaultValues: {
      goalDistance: 21,
    },
  });

  function onSubmit(data: OnboardingFormValues) {
    setPreferences(data);
    router.push('/');
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">Welcome to MarathonMind!</CardTitle>
        <CardDescription>Tell us about your running style to get personalized recommendations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">What's your running level?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="BEGINNER">Beginner</SelectItem>
                      <SelectItem value="INTERMEDIATE">Intermediate</SelectItem>
                      <SelectItem value="ADVANCED">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  {field.value && <FormDescription>{levelDescriptions[field.value]}</FormDescription>}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="goalDistance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">What's your primary goal distance?</FormLabel>
                  <FormControl>
                    <div>
                      <Slider
                        min={5}
                        max={42}
                        step={1}
                        onValueChange={(value) => field.onChange(value[0])}
                        defaultValue={[field.value]}
                      />
                      <div className="text-center font-semibold text-primary">{field.value} km</div>
                    </div>
                  </FormControl>
                  <FormDescription>
                    Select the distance you are most interested in (5km to Full Marathon).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="preferredRegion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Where do you prefer to run?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a region" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {REGIONS.map((region) => (
                        <SelectItem key={region} value={region}>
                          {region}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    This helps us find races near you.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full">
              <Rocket className="mr-2 h-4 w-4" />
              Start Recommendations
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
