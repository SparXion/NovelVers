'use server';

/**
 * @fileOverview This file defines a Genkit flow for checking lore consistency in a novel.
 *
 * checkLoreConsistency - An async function that takes novel lore as input and returns a consistency report.
 * CheckLoreConsistencyInput - The input type for the checkLoreConsistency function.
 * CheckLoreConsistencyOutput - The output type for the checkLoreConsistency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckLoreConsistencyInputSchema = z.object({
  novelLore: z
    .string()
    .describe(
      'The complete lore of the novel, including character descriptions, timelines, event details, and relationship mappings.'
    ),
});
export type CheckLoreConsistencyInput = z.infer<typeof CheckLoreConsistencyInputSchema>;

const CheckLoreConsistencyOutputSchema = z.object({
  consistencyReport: z
    .string()
    .describe(
      'A detailed report highlighting any inconsistencies, conflicts, or discrepancies found in the novel lore. It should include specific examples and suggestions for resolution.'
    ),
});
export type CheckLoreConsistencyOutput = z.infer<typeof CheckLoreConsistencyOutputSchema>;

export async function checkLoreConsistency(
  input: CheckLoreConsistencyInput
): Promise<CheckLoreConsistencyOutput> {
  return checkLoreConsistencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkLoreConsistencyPrompt',
  input: {schema: CheckLoreConsistencyInputSchema},
  output: {schema: CheckLoreConsistencyOutputSchema},
  prompt: `You are a meticulous lore master, skilled at identifying inconsistencies in fictional narratives.

  Analyze the following novel lore and generate a comprehensive consistency report, pointing out any errors in timelines, character relationships, or event details. Provide specific examples and suggest solutions to resolve these inconsistencies.

  Novel Lore: {{{novelLore}}}
  `,
});

const checkLoreConsistencyFlow = ai.defineFlow(
  {
    name: 'checkLoreConsistencyFlow',
    inputSchema: CheckLoreConsistencyInputSchema,
    outputSchema: CheckLoreConsistencyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
