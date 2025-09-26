'use server';

/**
 * @fileOverview A flow that generates data entry fields based on user instructions.
 *
 * - generateDataEntryFields - A function that generates data entry fields based on instructions.
 * - GenerateDataEntryFieldsInput - The input type for the generateDataEntryFields function.
 * - GenerateDataEntryFieldsOutput - The return type for the generateDataEntryFields function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDataEntryFieldsInputSchema = z.object({
  instructions: z
    .string()
    .describe('Instructions for generating the data entry fields.'),
});
export type GenerateDataEntryFieldsInput = z.infer<
  typeof GenerateDataEntryFieldsInputSchema
>;

const GenerateDataEntryFieldsOutputSchema = z.object({
  fields: z
    .string()
    .describe(
      'A string representation of the data entry fields, formatted as JSON.'
    ),
});
export type GenerateDataEntryFieldsOutput = z.infer<
  typeof GenerateDataEntryFieldsOutputSchema
>;

export async function generateDataEntryFields(
  input: GenerateDataEntryFieldsInput
): Promise<GenerateDataEntryFieldsOutput> {
  return generateDataEntryFieldsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDataEntryFieldsPrompt',
  input: {schema: GenerateDataEntryFieldsInputSchema},
  output: {schema: GenerateDataEntryFieldsOutputSchema},
  prompt: `You are a helpful assistant that generates data entry fields based on user instructions.

  Instructions: {{{instructions}}}

  Based on the instructions, generate a JSON object representing the data entry fields. Ensure that the JSON object is valid and contains the necessary information for each field, such as label, type, and any validation rules. Enclose the result inside a JSON code block.
  `,
});

const generateDataEntryFieldsFlow = ai.defineFlow(
  {
    name: 'generateDataEntryFieldsFlow',
    inputSchema: GenerateDataEntryFieldsInputSchema,
    outputSchema: GenerateDataEntryFieldsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
