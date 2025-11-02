import { config } from 'dotenv';
config();

import '@/ai/flows/generate-initial-remedy-suggestions.ts';
import '@/ai/flows/summarize-case-history.ts';
import '@/ai/flows/ai-remedy-suggestion.ts';