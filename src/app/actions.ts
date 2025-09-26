'use server';

import { generateDataEntryFields } from '@/ai/flows/generate-data-entry-fields';
import { z } from 'zod';

const FieldSchema = z.object({
  name: z.string().describe("The name of the field, used as a key. Should be camelCase."),
  label: z.string().describe("A human-readable label for the field."),
  type: z.enum(['string', 'number', 'date', 'boolean', 'text']).describe("The data type of the field."),
  placeholder: z.string().optional().describe("Placeholder text for the input field."),
  required: z.boolean().optional().describe("Whether the field is required."),
});

const FormSchema = z.object({
  fields: z.array(FieldSchema),
});

export type Field = z.infer<typeof FieldSchema>;

export async function generateFormAction(
  prevState: any,
  formData: FormData
): Promise<{ fields: Field[] | null; error: string | null, collectionName: string | null }> {
  const instructions = formData.get('instructions');

  if (!instructions || typeof instructions !== 'string') {
    return { fields: null, error: 'Please provide instructions.', collectionName: null };
  }

  try {
    const result = await generateDataEntryFields({ instructions });
    
    // The AI might wrap the JSON in a markdown code block
    const cleanedJsonString = result.fields.replace(/```json\n?|```/g, '').trim();
    const parsedJson = JSON.parse(cleanedJsonString);
    
    // The AI might return an object with a "fields" key, or just the array.
    // It also might return a root key for the collection name.
    const fieldsArray = parsedJson.fields || (Array.isArray(parsedJson) ? parsedJson : []);
    
    let collectionName = 'customData';
    // Check if the parsed JSON is an object and has keys other than 'fields'
    if(typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
        const keys = Object.keys(parsedJson);
        if (keys.length === 1 && keys[0] !== 'fields') {
            collectionName = keys[0];
        }
    }


    const validationResult = FormSchema.safeParse({ fields: fieldsArray });

    if (!validationResult.success) {
      console.error('AI response validation error:', validationResult.error.flatten());
      return { fields: null, error: 'The generated form structure was invalid. Please try a different prompt.', collectionName: null };
    }

    return { fields: validationResult.data.fields, error: null, collectionName };
  } catch (e) {
    console.error(e);
    return { fields: null, error: 'Failed to generate form. The AI may have returned an unexpected format.', collectionName: null };
  }
}
