'use client';

import Image from 'next/image';
import { Calendar, MapPin, Award, ChevronsRight, BarChart, Users, NotebookPen } from 'lucide-react';
import { useFormState, useFormStatus } from 'react-dom';

import type { Marathon } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { GroupApplicationModal } from './group-application-modal';
import React, { useState } from 'react';
import { useUserPreferences } from '@/hooks/use-user-preferences';
import { generatePlanAction } from '@/app/actions';
import { GeneratedPlan } from './generated-plan';
import { Label } from './ui/label';
import { Input } from './ui/input';


interface MarathonDetailModalProps {
  marathon: Marathon;
  isOpen: boolean;
  onClose: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating Plan...' : 'Generate My Training Plan'}
    </Button>
  );
}

export function MarathonDetailModal({ marathon, isOpen, onClose }: MarathonDetailModalProps) {
  const [isGroupApplyOpen, setGroupApplyOpen] = useState(false);
  const { preferences } = useUserPreferences();
  
  const initialState = { marathonTitle: marathon.title, runnerLevel: preferences?.level ?? 'BEGINNER', preferredRegion: marathon.location, goalDistance: preferences?.goalDistance ?? 10 };
  const [state, formAction] = useFormState(generatePlanAction, null);

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-extrabold tracking-tight">{marathon.title}</DialogTitle>
            <DialogDescription className="flex items-center gap-4 pt-2">
              <span className="flex items-center"><MapPin className="mr-2 h-4 w-4" /> {marathon.location}</span>
              <span className="flex items-center"><Calendar className="mr-2 h-4 w-4" /> {marathon.date.toLocaleDateString()}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <Image
                src={marathon.courseImageUrl}
                alt={`Course for ${marathon.title}`}
                width={600}
                height={400}
                className="w-full rounded-lg object-cover shadow-md"
                data-ai-hint="marathon course"
              />
              <div className="space-y-2">
                <h3 className="font-semibold">Event Details</h3>
                <div className="flex items-center text-sm"><Award className="mr-2 h-4 w-4 text-primary" /> Organizer: {marathon.organizer}</div>
                <div className="flex items-center text-sm"><ChevronsRight className="mr-2 h-4 w-4 text-primary" /> Distances: {marathon.distances.join('km, ')}km</div>
                <div className="flex items-center text-sm"><BarChart className="mr-2 h-4 w-4 text-primary" /> Difficulty: <Badge variant={marathon.difficulty === 'EASY' ? 'secondary' : marathon.difficulty === 'HARD' ? 'destructive' : 'outline'}>{marathon.difficulty}</Badge></div>
              </div>
               <Button onClick={() => setGroupApplyOpen(true)} className="w-full">
                <Users className="mr-2 h-4 w-4" /> Create Group Application
              </Button>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border bg-card p-4">
                <div className="flex items-center mb-4">
                    <NotebookPen className="h-6 w-6 mr-2 text-primary" />
                    <h3 className="text-xl font-bold">AI Training Plan</h3>
                </div>
                {state?.trainingPlan ? (
                  <GeneratedPlan plan={state.trainingPlan} onReset={() => formAction(initialState)} />
                ) : (
                <form action={formAction} className="space-y-4">
                  <input type="hidden" name="marathonTitle" value={marathon.title} />
                  <input type="hidden" name="runnerLevel" value={preferences?.level ?? 'BEGINNER'} />
                  <input type="hidden" name="preferredRegion" value={marathon.location} />
                  <input type="hidden" name="goalDistance" value={preferences?.goalDistance ?? 10} />
                  
                  <div className="space-y-2">
                    <Label htmlFor="goal">Your Personal Goal</Label>
                    <Input id="goal" name="goal" placeholder="e.g., Finish without stopping" required />
                    <p className="text-sm text-muted-foreground">Describe what you want to achieve in this race.</p>
                  </div>
                  
                  <SubmitButton />
                   {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
                </form>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <GroupApplicationModal
        isOpen={isGroupApplyOpen}
        onClose={() => setGroupApplyOpen(false)}
        marathonName={marathon.title}
      />
    </>
  );
}
