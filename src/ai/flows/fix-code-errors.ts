'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting and fixing errors in code.
 *
 * It exports:
 * - `fixCodeErrors`: An async function that takes code as input and returns suggested fixes.
 * - `FixCodeErrorsInput`: The input type for the `fixCodeErrors` function.
 * - `FixCodeErrorsOutput`: The output type for the `fixCodeErrors` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FixCodeErrorsInputSchema = z.object({
  code: z.string().describe('The code to be checked for errors.'),
});
export type FixCodeErrorsInput = z.infer<typeof FixCodeErrorsInputSchema>;

const FixCodeErrorsOutputSchema = z.object({
  correctedCode: z.string().describe('The code with suggested fixes applied.'),
  explanation: z
    .string()
    .describe('An explanation of the errors and the suggested fixes.'),
});
export type FixCodeErrorsOutput = z.infer<typeof FixCodeErrorsOutputSchema>;

export async function fixCodeErrors(input: FixCodeErrorsInput): Promise<FixCodeErrorsOutput> {
  return fixCodeErrorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fixCodeErrorsPrompt',
  input: {schema: FixCodeErrorsInputSchema},
  output: {schema: FixCodeErrorsOutputSchema},
  prompt: `You are an AI code assistant that specializes in identifying and fixing errors in code.

  Analyze the following code and provide a corrected version along with an explanation of the changes.

  Original Code:
  \`\`\`
  {{{code}}}
  \`\`\`
  `,
});

const fixCodeErrorsFlow = ai.defineFlow(
  {
    name: 'fixCodeErrorsFlow',
    inputSchema: FixCodeErrorsInputSchema,
    outputSchema: FixCodeErrorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
