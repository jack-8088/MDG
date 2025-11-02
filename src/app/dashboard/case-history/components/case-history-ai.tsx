'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getCaseSummary, getRemedySuggestions } from '@/app/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

const initialState = {
  message: '',
  summary: '',
  suggestions: null,
};

function SubmitButton({ action }: { action: 'summarize' | 'suggest' }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {action === 'summarize' ? (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          {pending ? 'Summarizing...' : 'Summarize with AI'}
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-4 w-4" />
          {pending ? 'Generating...' : 'Get Remedy Suggestions'}
        </>
      )}
    </Button>
  );
}

export function CaseHistoryAI({ fullHistoryText }: { fullHistoryText: string }) {
  const { toast } = useToast();
  const [summaryState, summaryFormAction] = useFormState(getCaseSummary, initialState);
  const [suggestionState, suggestionFormAction] = useFormState(getRemedySuggestions, { ...initialState, summary: summaryState.summary });
  
  useEffect(() => {
    if (summaryState.message && summaryState.message !== 'Invalid case history.') {
      toast({ title: 'AI Assistant', description: summaryState.message });
    }
  }, [summaryState, toast]);

  useEffect(() => {
    if (suggestionState.message && suggestionState.message !== 'Invalid case history.') {
        toast({ title: 'AI Assistant', description: suggestionState.message });
      }
  }, [suggestionState, toast]);

  const finalState = suggestionState.message ? suggestionState : summaryState;

  return (
    <Card className="sticky top-6">
      <CardHeader>
        <CardTitle className="font-headline">AI-Powered Analysis</CardTitle>
        <CardDescription>
          Use AI to quickly summarize the case or suggest remedies.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form action={summaryFormAction} className="space-y-4">
          <Textarea
            name="caseHistory"
            placeholder="Enter case history here..."
            className="min-h-[150px]"
            defaultValue={fullHistoryText}
          />
          <SubmitButton action="summarize" />
        </form>
         {finalState.summary && (
             <form action={suggestionFormAction}>
                 <input type="hidden" name="caseHistory" value={fullHistoryText} />
                 <SubmitButton action="suggest" />
             </form>
         )}

        {(finalState.summary || finalState.suggestions) && (
          <ScrollArea className="h-72 rounded-md border p-4">
            {finalState.summary && (
              <div className="space-y-2">
                <h3 className="font-semibold text-sm flex items-center">
                  <Sparkles className="h-4 w-4 mr-2 text-primary" />
                  Case Summary
                </h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{finalState.summary}</p>
              </div>
            )}
            
            {finalState.suggestions && (
              <div className="space-y-4 mt-4">
                <div>
                    <h3 className="font-semibold text-sm flex items-center mb-2">
                        <Lightbulb className="h-4 w-4 mr-2 text-primary" />
                        Suggested Remedies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {finalState.suggestions.suggestedRemedies.map((remedy) => (
                            <Badge key={remedy} variant="outline">{remedy}</Badge>
                        ))}
                    </div>
                </div>
                 <div>
                    <h3 className="font-semibold text-sm flex items-center">
                       Reasoning
                    </h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{finalState.suggestions.reasoning}</p>
                </div>
              </div>
            )}
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
