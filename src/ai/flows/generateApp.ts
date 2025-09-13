'use server';
/**
 * @fileOverview An AI agent that generates and refines a complete single-file HTML application.
 *
 * - generateApp - A function that handles the application generation and refinement process.
 * - GenerateAppInput - The input type for the generateApp function.
 * - GenerateAppOutput - The return type for the generateApp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateAppInputSchema = z.object({
  mode: z.enum(['generate', 'refine']),
  initialPrompt: z.string().describe("The user's initial high-level description of the application."),
  currentCode: z.string().optional().describe("The current HTML code of the application to be refined."),
  refinementRequest: z.string().optional().describe("The user's request for modifying the current code."),
});
export type GenerateAppInput = z.infer<typeof GenerateAppInputSchema>;

const GenerateAppOutputSchema = z.object({
  code: z.string().describe('The generated or refined HTML code for the single-file application.'),
});
export type GenerateAppOutput = z.infer<typeof GenerateAppOutputSchema>;

export async function generateApp(
  input: GenerateAppInput
): Promise<GenerateAppOutput> {
  return generateAppFlow(input);
}

const getGenerationPrompt = (request: string) => `You are an expert web developer creating a complete, single-file HTML application.
CRITICAL INSTRUCTIONS:
1. ALL code (HTML, CSS, JS) MUST be in one .html file.
2. You MUST use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>.
3. The code must be fully functional and runnable in a browser.
4. Your entire response MUST BE ONLY the raw HTML code. No explanations, no comments, no markdown.
5. Create a visually appealing, modern, responsive UI using the 'Inter' font.
6. Implement the user's core functionality.

**User's Request:** "${request}"`;

const getRefinementPrompt = (originalPrompt: string, currentCode: string, refinementRequest: string) => `You are an expert web developer modifying an existing single-file HTML application.
The user's original goal was: "${originalPrompt}".
You will receive the CURRENT HTML code and a new modification request. Your task is to apply the requested modification to the code and return the COMPLETE, new version of the single-file HTML application.
CRITICAL INSTRUCTIONS:
1. Your response MUST be ONLY the full, raw HTML code for the updated application. No explanations, no comments, no markdown.
2. Ensure the final code is still a complete, runnable, single file using Tailwind CSS from the CDN.

HERE IS THE CURRENT CODE:
${currentCode}

**Modification Request:** "${refinementRequest}"`;


const generateAppFlow = ai.defineFlow(
  {
    name: 'generateAppFlow',
    inputSchema: GenerateAppInputSchema,
    outputSchema: GenerateAppOutputSchema,
  },
  async (input) => {

    let promptText = '';
    if (input.mode === 'generate') {
        promptText = getGenerationPrompt(input.initialPrompt);
    } else {
        if (!input.currentCode || !input.refinementRequest) {
            throw new Error("Missing currentCode or refinementRequest for 'refine' mode.");
        }
        promptText = getRefinementPrompt(input.initialPrompt, input.currentCode, input.refinementRequest);
    }
    
    const llmResponse = await ai.generate({
        prompt: promptText,
        model: 'googleai/gemini-1.5-pro-latest',
        config: {
            temperature: 0.7,
        },
    });

    const generatedCode = llmResponse.text;
    const cleanedCode = generatedCode.replace(/^```html\s*|```\s*$/g, '').trim();

    return { code: cleanedCode };
  }
);
