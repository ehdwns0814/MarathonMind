'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalendarIcon, ClipboardCopy, Users } from 'lucide-react';
import { format } from 'date-fns';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface GroupApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  marathonName: string;
}

const formSchema = z.object({
  crewName: z.string().min(2, { message: 'Crew name must be at least 2 characters.' }),
  deadline: z.date({ required_error: 'An application deadline is required.' }),
  targetHeadcount: z.coerce.number().int().positive().optional(),
});

export function GroupApplicationModal({ isOpen, onClose, marathonName }: GroupApplicationModalProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [shareableLink, setShareableLink] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { crewName: '' },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, this would save to Firestore and generate a real link.
    const mockId = `group-${Math.random().toString(36).substring(2, 9)}`;
    const link = `${window.location.origin}/apply/${mockId}`;
    setShareableLink(link);
    setShowSuccess(true);
    form.reset();
    onClose();
  }
  
  const copyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    toast({
        title: "Link Copied!",
        description: "The shareable application link has been copied to your clipboard.",
    });
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center"><Users className="mr-2 h-5 w-5" /> Create Group Application</DialogTitle>
            <DialogDescription>
              Organize your crew for the <strong>{marathonName}</strong>.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="crewName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Crew Name</FormLabel>
                    <FormControl><Input placeholder="e.g., Seoul Runners Club" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deadline"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Application Deadline</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn('pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetHeadcount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Headcount (Optional)</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 20" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">Create Application Page</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Application Page Created!</AlertDialogTitle>
            <AlertDialogDescription>
              Share this link with your crew members to have them sign up.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="relative mt-2 rounded-md border bg-muted p-3">
            <code className="text-sm text-muted-foreground break-all">{shareableLink}</code>
            <Button size="icon" variant="ghost" className="absolute top-1/2 right-2 -translate-y-1/2" onClick={copyLink}>
                <ClipboardCopy className="h-4 w-4" />
            </Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowSuccess(false)}>Done</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
