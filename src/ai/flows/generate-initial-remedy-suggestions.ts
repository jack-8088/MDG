'use server';
/**
 * @fileOverview Generates initial remedy suggestions based on patient case history and repertory analysis.
 *
 * - generateInitialRemedySuggestions - A function that takes patient data and returns potential remedy suggestions.
 * - GenerateInitialRemedySuggestionsInput - The input type for the generateInitialRemedySuggestions function.
 * - GenerateInitialRemedySuggestionsOutput - The return type for the generateInitialRemedySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialRemedySuggestionsInputSchema = z.object({
  caseHistory: z.string().describe('Detailed case history of the patient, including symptoms and progression.'),
  repertoryAnalysis: z.string().describe('Results of the repertory analysis performed on the patient.'),
});
export type GenerateInitialRemedySuggestionsInput = z.infer<typeof GenerateInitialRemedySuggestionsInputSchema>;

const GenerateInitialRemedySuggestionsOutputSchema = z.object({
  suggestedRemedies: z.array(z.string()).describe('List of potential remedies suggested by the AI.'),
  reasoning: z.string().describe('Explanation of why these remedies are suggested based on the provided information.'),
});
export type GenerateInitialRemedySuggestionsOutput = z.infer<typeof GenerateInitialRemedySuggestionsOutputSchema>;

export async function generateInitialRemedySuggestions(
  input: GenerateInitialRemedySuggestionsInput
): Promise<GenerateInitialRemedySuggestionsOutput> {
  return generateInitialRemedySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialRemedySuggestionsPrompt',
  input: {schema: GenerateInitialRemedySuggestionsInputSchema},
  output: {schema: GenerateInitialRemedySuggestionsOutputSchema},
  prompt: `You are an AI assistant to a Homeopathic Practitioner. You are tasked with suggesting potential remedies based on the provided patient case history and repertory analysis.

Case History:
{{caseHistory}}

Repertory Analysis:
{{repertoryAnalysis}}

Based on the case history and repertory analysis, suggest potential remedies and explain your reasoning for each suggestion.

Format your response as follows:
Suggested Remedies: [Remedy1, Remedy2, ...]
Reasoning: Explanation of why these remedies are suggested.
`,
});

const generateInitialRemedySuggestionsFlow = ai.defineFlow(
  {
    name: 'generateInitialRemedySuggestionsFlow',
    inputSchema: GenerateInitialRemedySuggestionsInputSchema,
    outputSchema: GenerateInitialRemedySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
