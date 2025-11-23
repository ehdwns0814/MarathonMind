'use client';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { RefreshCcw } from 'lucide-react';

interface GeneratedPlanProps {
  plan: string;
  onReset: () => void;
}

export function GeneratedPlan({ plan, onReset }: GeneratedPlanProps) {
  // Simple markdown-like to HTML conversion for presentation
  const formatPlan = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('## ')) return <h3 key={index} className="text-lg font-semibold mt-4 mb-2">{line.substring(3)}</h3>;
        if (line.startsWith('# ')) return <h2 key={index} className="text-xl font-bold mt-6 mb-3">{line.substring(2)}</h2>;
        if (line.startsWith('* ')) return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
        if (line.trim() === '') return <br key={index} />;
        return <p key={index}>{line}</p>;
      });
  };

  return (
    <Card className="bg-background/50 max-h-[400px] overflow-y-auto">
      <CardHeader>
        <CardTitle className="text-lg">Your Personalized Plan</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="prose prose-sm dark:prose-invert max-w-none">
            {formatPlan(plan)}
        </div>
        <Button onClick={onReset} variant="outline" className="w-full mt-4">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Generate New Plan
        </Button>
      </CardContent>
    </Card>
  );
}
