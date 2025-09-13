// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Explains a code snippet in plain language.
 *
 * - explainCodeSnippet - A function that explains a code snippet.
 * - ExplainCodeSnippetInput - The input type for the explainCodeSnippet function.
 * - ExplainCodeSnippetOutput - The return type for the explainCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCodeSnippetInputSchema = z.object({
  code: z.string().describe('The code snippet to explain.'),
});

export type ExplainCodeSnippetInput = z.infer<typeof ExplainCodeSnippetInputSchema>;

const ExplainCodeSnippetOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the code snippet in plain language.'),
});

export type ExplainCodeSnippetOutput = z.infer<typeof ExplainCodeSnippetOutputSchema>;

export async function explainCodeSnippet(input: ExplainCodeSnippetInput): Promise<ExplainCodeSnippetOutput> {
  return explainCodeSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCodeSnippetPrompt',
  input: {schema: ExplainCodeSnippetInputSchema},
  output: {schema: ExplainCodeSnippetOutputSchema},
  prompt: `You are an expert software developer, and you are explaining a code snippet to a junior developer.

  Explain the following code snippet in plain language, so that a junior developer can understand it:

  {{code}}`,
});

const explainCodeSnippetFlow = ai.defineFlow({
  name: 'explainCodeSnippetFlow',
  inputSchema: ExplainCodeSnippetInputSchema,
  outputSchema: ExplainCodeSnippetOutputSchema,
}, async input => {
  const {output} = await prompt(input);
  return output!;
});
