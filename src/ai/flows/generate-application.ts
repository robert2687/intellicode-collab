'use server';
/**
 * @fileOverview An AI agent that generates a full application structure from a description.
 *
 * - generateApplication - A function that handles the application generation process.
 * - GenerateApplicationInput - The input type for the generateApplication function.
 * - GenerateApplicationOutput - The return type for the generateApplication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateApplicationInputSchema = z.object({
  description: z
    .string()
    .describe('A description of the application to be generated.'),
});
export type GenerateApplicationInput = z.infer<
  typeof GenerateApplicationInputSchema
>;

const GenerateApplicationOutputSchema = z.object({
  code: z.string().describe('The generated code for the main application file (e.g., page.tsx).'),
  explanation: z.string().describe('An explanation of the generated application structure and code.')
});
export type GenerateApplicationOutput = z.infer<
  typeof GenerateApplicationOutputSchema
>;

export async function generateApplication(
  input: GenerateApplicationInput
): Promise<GenerateApplicationOutput> {
  return generateApplicationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateApplicationPrompt',
  input: {schema: GenerateApplicationInputSchema},
  output: {schema: GenerateApplicationOutputSchema},
  prompt: `You are an expert software architect who can generate a complete Next.js and React application from a high-level description.
  The user will provide a description of the application they want to build.
  Your task is to generate the code for the main \`page.tsx\` file for a new Next.js application that uses React, TypeScript, Tailwind CSS, and shadcn/ui components.

  The generated code should be a single file that represents the main page of the application. It should be well-structured, include placeholder content, and be fully functional.

  Also provide a brief explanation of the application structure, the components used, and how they work together.

  Description: {{{description}}}
  `,
});

const generateApplicationFlow = ai.defineFlow(
  {
    name: 'generateApplicationFlow',
    inputSchema: GenerateApplicationInputSchema,
    outputSchema: GenerateApplicationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
