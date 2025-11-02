'use server';
/**
 * @fileOverview AI-powered remedy suggestion tool based on patient history and repertory analysis.
 *
 * - aiRemedySuggestion - A function that suggests potential remedies based on provided data.
 * - AiRemedySuggestionInput - The input type for the aiRemedySuggestion function.
 * - AiRemedySuggestionOutput - The return type for the aiRemedySuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiRemedySuggestionInputSchema = z.object({
  caseHistory: z.string().describe('Detailed case history of the patient, including symptoms and progression.'),
  repertoryAnalysis: z.string().describe('Results of the repertory analysis performed on the patient.'),
});
export type AiRemedySuggestionInput = z.infer<typeof AiRemedySuggestionInputSchema>;

const AiRemedySuggestionOutputSchema = z.object({
  suggestedRemedies: z.array(z.string()).describe('List of potential remedies suggested by the AI.'),
  reasoning: z.string().describe('Explanation of why these remedies are suggested based on the provided information.'),
});
export type AiRemedySuggestionOutput = z.infer<typeof AiRemedySuggestionOutputSchema>;

export async function aiRemedySuggestion(
  input: AiRemedySuggestionInput
): Promise<AiRemedySuggestionOutput> {
  return aiRemedySuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRemedySuggestionPrompt',
  input: {schema: AiRemedySuggestionInputSchema},
  output: {schema: AiRemedySuggestionOutputSchema},
  prompt: `You are an AI assistant to a Homeopathic Practitioner. You are tasked with suggesting potential remedies based on the provided patient case history and repertory analysis.\n\nCase History:\n{{caseHistory}}\n\nRepertory Analysis:\n{{repertoryAnalysis}}\n\nBased on the case history and repertory analysis, suggest potential remedies and explain your reasoning for each suggestion.\n\nFormat your response as follows:\nSuggested Remedies: [Remedy1, Remedy2, ...]\nReasoning: Explanation of why these remedies are suggested.\n`,
});

const aiRemedySuggestionFlow = ai.defineFlow(
  {
    name: 'aiRemedySuggestionFlow',
    inputSchema: AiRemedySuggestionInputSchema,
    outputSchema: AiRemedySuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
