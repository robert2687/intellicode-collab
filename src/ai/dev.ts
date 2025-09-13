import { config } from 'dotenv';
config();

import '@/ai/flows/explain-code-snippet.ts';
import '@/ai/flows/suggest-code-improvements.ts';
import '@/ai/flows/fix-code-errors.ts';
import '@/ai/flows/generate-code-from-description.ts';
import '@/ai/flows/generate-application.ts';
import '@/ai/flows/prototype-app.ts';
import '@/ai/flows/generate-image-caption.ts';
