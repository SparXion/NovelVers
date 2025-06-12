'use server';
/**
 * @fileOverview Image generation flow for novel assets.
 *
 * - generateNovelAssetImage - A function that generates an image based on a text prompt.
 * - GenerateNovelAssetImageInput - The input type for the generateNovelAssetImage function.
 * - GenerateNovelAssetImageOutput - The return type for the generateNovelAssetImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateNovelAssetImageInputSchema = z.object({
  assetDescription: z
    .string()
    .describe('A detailed description of the asset to be generated.'),
});
export type GenerateNovelAssetImageInput = z.infer<
  typeof GenerateNovelAssetImageInputSchema
>;

const GenerateNovelAssetImageOutputSchema = z.object({
  imageUrl: z
    .string() // Data URI for the generated image.
    .describe(
      'The generated image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Ensure correct formatting
    ),
});
export type GenerateNovelAssetImageOutput = z.infer<
  typeof GenerateNovelAssetImageOutputSchema
>;

export async function generateNovelAssetImage(
  input: GenerateNovelAssetImageInput
): Promise<GenerateNovelAssetImageOutput> {
  return generateNovelAssetImageFlow(input);
}

const generateNovelAssetImageFlow = ai.defineFlow(
  {
    name: 'generateNovelAssetImageFlow',
    inputSchema: GenerateNovelAssetImageInputSchema,
    outputSchema: GenerateNovelAssetImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: `Generate an image of the following novel asset: ${input.assetDescription}`,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {imageUrl: media.url!};
  }
);
