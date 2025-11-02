import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { caseHistory } from '@/lib/data';
import { CaseHistoryAI } from './components/case-history-ai';

export default function CaseHistoryPage() {
  const fullHistoryText = caseHistory.map(entry => `## ${entry.title} (${entry.date})\n\n${entry.content}`).join('\n\n---\n\n');
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Case History
        </h1>
        <p className="text-muted-foreground">
          A comprehensive record of your consultations and symptom progression.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="font-headline text-xl font-semibold mb-4">Consultation Timeline</h2>
          <Accordion type="single" collapsible defaultValue="ch1">
            {caseHistory.map((entry) => (
              <AccordionItem value={entry.id} key={entry.id}>
                <AccordionTrigger className="font-semibold">
                  {entry.title} - {new Date(entry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm max-w-none text-muted-foreground">
                  <p className="whitespace-pre-wrap">{entry.content}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        <div className="lg:col-span-1">
          <CaseHistoryAI fullHistoryText={fullHistoryText} />
        </div>
      </div>
    </div>
  );
}
