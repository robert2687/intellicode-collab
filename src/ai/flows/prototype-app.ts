'use server';
/**
 * @fileOverview An AI agent that generates a full application structure from a description and an optional image.
 *
 * - prototypeApp - A function that handles the application generation process.
 * - PrototypeAppInput - The input type for the prototypeApp function.
 * - PrototypeAppOutput - The return type for the prototypeApp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const PrototypeAppInputSchema = z.object({
  description: z
    .string()
    .describe('A description of the application to be generated.'),
  imageDataUri: z.string().optional().describe(
    "An optional reference image for visual inspiration, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});
export type PrototypeAppInput = z.infer<
  typeof PrototypeAppInputSchema
>;

const PrototypeAppOutputSchema = z.object({
  code: z.string().describe('The generated code for the main application file (e.g., page.tsx).'),
  explanation: z.string().describe('An explanation of the generated application structure and code.')
});
export type PrototypeAppOutput = z.infer<
  typeof PrototypeAppOutputSchema
>;

export async function prototypeApp(
  input: PrototypeAppInput
): Promise<PrototypeAppOutput> {
  return prototypeAppFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prototypeAppPrompt',
  input: {schema: PrototypeAppInputSchema},
  output: {schema: PrototypeAppOutputSchema},
  prompt: `You are an expert software architect who can generate a complete Next.js and React application from a high-level description and an optional reference image for visual inspiration.
  The user will provide a description of the application they want to build.
  Your task is to generate the code for the main \`page.tsx\` file for a new Next.js application that uses React, TypeScript, Tailwind CSS, and shadcn/ui components.

  The generated code should be a single file that represents the main page of the application. It should be well-structured, include placeholder content, and be fully functional.

  If an image is provided, use it as a visual guide for the layout, color scheme, and overall aesthetic of the application.

  Also provide a brief explanation of the application structure, the components used, and how they work together.

  Description: {{{description}}}
  {{#if imageDataUri}}
  Reference Image:
  {{media url=imageDataUri}}
  {{/if}}
  `,
});

const prototypeAppFlow = ai.defineFlow(
  {
    name: 'prototypeAppFlow',
    inputSchema: PrototypeAppInputSchema,
    outputSchema: PrototypeAppOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
