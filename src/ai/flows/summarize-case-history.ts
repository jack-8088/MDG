'use server';
/**
 * @fileOverview Summarizes a patient's case history to quickly understand key symptoms and constitutional information.
 *
 * - summarizeCaseHistory - A function that summarizes the patient's case history.
 * - SummarizeCaseHistoryInput - The input type for the summarizeCaseHistory function.
 * - SummarizeCaseHistoryOutput - The return type for the summarizeCaseHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCaseHistoryInputSchema = z.object({
  caseHistory: z
    .string()
    .describe('The complete case history of the patient, including symptoms and constitutional information.'),
});
export type SummarizeCaseHistoryInput = z.infer<typeof SummarizeCaseHistoryInputSchema>;

const SummarizeCaseHistoryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the patient case history.'),
});
export type SummarizeCaseHistoryOutput = z.infer<typeof SummarizeCaseHistoryOutputSchema>;

export async function summarizeCaseHistory(input: SummarizeCaseHistoryInput): Promise<SummarizeCaseHistoryOutput> {
  return summarizeCaseHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCaseHistoryPrompt',
  input: {schema: SummarizeCaseHistoryInputSchema},
  output: {schema: SummarizeCaseHistoryOutputSchema},
  prompt: `You are an expert medical practitioner summarizing patient case histories.

  Please provide a concise summary of the following case history, highlighting the key symptoms and constitutional information.

  Case History: {{{caseHistory}}}`,
});

const summarizeCaseHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeCaseHistoryFlow',
    inputSchema: SummarizeCaseHistoryInputSchema,
    outputSchema: SummarizeCaseHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
