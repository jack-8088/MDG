
'use server';

import { generateInitialRemedySuggestions } from "@/ai/flows/generate-initial-remedy-suggestions";
import { summarizeCaseHistory } from "@/ai/flows/summarize-case-history";
import { z } from "zod";

const caseHistorySchema = z.object({
  caseHistory: z.string().min(10, "Case history is too short."),
});

export async function getCaseSummary(prevState: any, formData: FormData) {
  const validatedFields = caseHistorySchema.safeParse({
    caseHistory: formData.get('caseHistory'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid case history.',
      summary: '',
      suggestions: null
    };
  }

  try {
    const result = await summarizeCaseHistory({ caseHistory: validatedFields.data.caseHistory });
    return {
      message: 'Summary generated.',
      summary: result.summary,
      suggestions: null
    };
  } catch (error) {
    return {
      message: 'Failed to generate summary.',
      summary: '',
      suggestions: null
    };
  }
}

export async function getRemedySuggestions(prevState: any, formData: FormData) {
  const validatedFields = caseHistorySchema.safeParse({
    caseHistory: formData.get('caseHistory'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid case history.',
      summary: '',
      suggestions: null
    };
  }
  
  // Mock repertory analysis for demonstration
  const repertoryAnalysis = `
    - HEAD - PAIN - throbbing - Temples - right: Belladonna (3), Sanguinaria (2)
    - MIND - ANXIETY - general: Aconite (3), Arsenicum (3)
    - GENERALS - CHILL - tendency to: Psorinum (2), Silicea (2)
  `;

  try {
    const result = await generateInitialRemedySuggestions({ 
      caseHistory: validatedFields.data.caseHistory,
      repertoryAnalysis
    });
    return {
      message: 'Suggestions generated.',
      summary: prevState.summary,
      suggestions: result
    };
  } catch (error) {
    return {
      message: 'Failed to generate suggestions.',
      summary: prevState.summary,
      suggestions: null
    };
  }
}
