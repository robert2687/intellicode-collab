// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting code improvements.
 *
 * It analyzes code and suggests improvements for readability, maintainability, and performance.
 *
 * @exports {
 *   suggestCodeImprovements: (input: SuggestCodeImprovementsInput) => Promise<SuggestCodeImprovementsOutput>;
 *   SuggestCodeImprovementsInput: z.infer<typeof SuggestCodeImprovementsInputSchema>;
 *   SuggestCodeImprovementsOutput: z.infer<typeof SuggestCodeImprovementsOutputSchema>;
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeImprovementsInputSchema = z.object({
  code: z.string().describe('The code to analyze and suggest improvements for.'),
  programmingLanguage: z
    .string()
    .describe('The programming language of the code.'),
});

export type SuggestCodeImprovementsInput = z.infer<
  typeof SuggestCodeImprovementsInputSchema
>;

const SuggestCodeImprovementsOutputSchema = z.object({
  improvements: z
    .string()
    .describe(
      'A list of suggested improvements for the code, including readability, maintainability, and performance enhancements.'
    ),
});

export type SuggestCodeImprovementsOutput = z.infer<
  typeof SuggestCodeImprovementsOutputSchema
>;

export async function suggestCodeImprovements(
  input: SuggestCodeImprovementsInput
): Promise<SuggestCodeImprovementsOutput> {
  return suggestCodeImprovementsFlow(input);
}

const suggestCodeImprovementsPrompt = ai.definePrompt({
  name: 'suggestCodeImprovementsPrompt',
  input: {
    schema: SuggestCodeImprovementsInputSchema,
  },
  output: {
    schema: SuggestCodeImprovementsOutputSchema,
  },
  prompt: `You are an AI code assistant that provides suggestions for improving code readability, maintainability, and performance.

  Analyze the following code and provide a list of suggested improvements. Explain why each improvement is recommended.

  Programming Language: {{{programmingLanguage}}}
  Code:
  {{{
    code
  }}}
  `,
});

const suggestCodeImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestCodeImprovementsFlow',
    inputSchema: SuggestCodeImprovementsInputSchema,
    outputSchema: SuggestCodeImprovementsOutputSchema,
  },
  async input => {
    const {output} = await suggestCodeImprovementsPrompt(input);
    return output!;
  }
);
