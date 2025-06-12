
'use server';
/**
 * @fileOverview A Genkit flow for generating novel chapter structures.
 *
 * - generateNovelStructure - An async function that takes a structure type or custom theme and returns a chapter outline.
 * - GenerateNovelStructureInput - The input type for the generateNovelStructure function.
 * - GenerateNovelStructureOutput - The output type for the generateNovelStructure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Schemas are not exported as they are only used internally by the flow.
const NovelStructureTypeSchema = z.enum([
  "THREE_ACT_STRUCTURE", 
  "HERO_JOURNEY", 
  "CUSTOM_THEME"
]).describe("The type of novel structure to generate.");
// This type is still exported for use in the client component
export type NovelStructureType = z.infer<typeof NovelStructureTypeSchema>;

const GenerateNovelStructureInputSchema = z.object({
  structureType: NovelStructureTypeSchema,
  customTheme: z.string().optional().describe('A custom theme or genre for the novel structure if structureType is CUSTOM_THEME. This can also be a specific named story structure like "KM Weiland story structure" or "Save the Cat Beat Sheet".'),
  numChapters: z.number().min(5).max(50).default(12).describe("Approximate number of chapters to generate."),
});
export type GenerateNovelStructureInput = z.infer<typeof GenerateNovelStructureInputSchema>;

const ChapterSchema = z.object({
  title: z.string().describe('A concise and engaging title for the chapter.'),
  summary: z.string().describe('A brief 1-2 sentence summary of the chapter\'s main events or purpose.'),
});
// This type is still exported for use in the client component
export type Chapter = z.infer<typeof ChapterSchema>;

const GenerateNovelStructureOutputSchema = z.object({
  chapters: z.array(ChapterSchema).describe('An array of generated chapter objects, each containing a title and a summary.'),
});
export type GenerateNovelStructureOutput = z.infer<typeof GenerateNovelStructureOutputSchema>;

export async function generateNovelStructure(
  input: GenerateNovelStructureInput
): Promise<GenerateNovelStructureOutput> {
  return generateNovelStructureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNovelStructurePrompt',
  input: {schema: GenerateNovelStructureInputSchema},
  output: {schema: GenerateNovelStructureOutputSchema},
  prompt: `You are an expert story structure assistant. Generate a novel chapter outline with approximately {{{numChapters}}} chapters.

Based on the following parameters:
Structure Type: {{{structureType}}}
{{#if customTheme}}Custom Theme/Genre/Named Structure: {{{customTheme}}}{{/if}}

Instructions:
- If 'THREE_ACT_STRUCTURE' is chosen, create a classic three-act structure (Setup, Confrontation, Resolution), dividing the chapters accordingly.
- If 'HERO_JOURNEY' is chosen, create a structure following the steps of the Hero's Journey (e.g., The Ordinary World, Call to Adventure, Refusal, Meeting the Mentor, Crossing the Threshold, Tests/Allies/Enemies, Approach, Ordeal, Reward, The Road Back, Resurrection, Return with Elixir), mapping them to chapters.
- If 'CUSTOM_THEME' is chosen:
  - If the '{{{customTheme}}}' input refers to a known specific story structure (e.g., "KM Weiland story structure", "Dan Harmon's Story Circle", "Save the Cat Beat Sheet", "Freytag's Pyramid"), research that specific structure and apply its key stages/beats to the {{{numChapters}}} chapters. Clearly indicate how the chapters map to the stages of the specified structure in their summaries if possible.
  - Otherwise, if '{{{customTheme}}}' is a general genre or theme (e.g., "sci-fi space opera", "fantasy epic", "modern detective story"), use that genre/theme to inspire a fitting chapter structure.
- For each chapter, provide a compelling title and a brief 1-2 sentence summary.
- Ensure the chapter titles and summaries logically progress the story according to the chosen structure or theme.
- Aim for around {{{numChapters}}} chapters in total.

Output the result as a JSON object matching the defined output schema.
`,
});

const generateNovelStructureFlow = ai.defineFlow(
  {
    name: 'generateNovelStructureFlow',
    inputSchema: GenerateNovelStructureInputSchema,
    outputSchema: GenerateNovelStructureOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

```