'use server';
/**
 * @fileOverview An AI agent that generates code from a description.
 *
 * - generateCodeFromDescription - A function that handles the code generation process.
 * - GenerateCodeFromDescriptionInput - The input type for the generateCodeFromDescription function.
 * - GenerateCodeFromDescriptionOutput - The return type for the generateCodeFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateCodeFromDescriptionInputSchema = z.object({
  description: z
    .string()
    .describe('A description of the code to be generated.'),
  language: z.string().describe('The programming language for the code.'),
});
export type GenerateCodeFromDescriptionInput = z.infer<
  typeof GenerateCodeFromDescriptionInputSchema
>;

const GenerateCodeFromDescriptionOutputSchema = z.object({
  code: z.string().describe('The generated code.'),
});
export type GenerateCodeFromDescriptionOutput = z.infer<
  typeof GenerateCodeFromDescriptionOutputSchema
>;

export async function generateCodeFromDescription(
  input: GenerateCodeFromDescriptionInput
): Promise<GenerateCodeFromDescriptionOutput> {
  return generateCodeFromDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeFromDescriptionPrompt',
  input: {schema: GenerateCodeFromDescriptionInputSchema},
  output: {schema: GenerateCodeFromDescriptionOutputSchema},
  prompt: `You are an expert software developer who can generate code from a description.

  Generate code in the specified language that satisfies the description.

  Language: {{{language}}}
  Description: {{{description}}}

  Here is the code:
  `,
});

const generateCodeFromDescriptionFlow = ai.defineFlow(
  {
    name: 'generateCodeFromDescriptionFlow',
    inputSchema: GenerateCodeFromDescriptionInputSchema,
    outputSchema: GenerateCodeFromDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
