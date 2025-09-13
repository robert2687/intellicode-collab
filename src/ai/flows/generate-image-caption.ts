'use server';
/**
 * @fileOverview An AI agent that generates a caption for an image.
 *
 * - generateImageCaption - A function that handles the image captioning process.
 * - GenerateImageCaptionInput - The input type for the generateImageCaption function.
 * - GenerateImageCaptionOutput - The return type for the generateImageCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateImageCaptionInputSchema = z.object({
  imageDataUri: z.string().describe(
    "The image to generate a caption for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});
export type GenerateImageCaptionInput = z.infer<
  typeof GenerateImageCaptionInputSchema
>;

const GenerateImageCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the image.'),
});
export type GenerateImageCaptionOutput = z.infer<
  typeof GenerateImageCaptionOutputSchema
>;

export async function generateImageCaption(
  input: GenerateImageCaptionInput
): Promise<GenerateImageCaptionOutput> {
  return generateImageCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImageCaptionPrompt',
  input: {schema: GenerateImageCaptionInputSchema},
  output: {schema: GenerateImageCaptionOutputSchema},
  prompt: `You are an expert at creating engaging and descriptive captions for images.
  
  Generate a caption for the following image:
  {{media url=imageDataUri}}
  `,
});

const generateImageCaptionFlow = ai.defineFlow(
  {
    name: 'generateImageCaptionFlow',
    inputSchema: GenerateImageCaptionInputSchema,
    outputSchema: GenerateImageCaptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
