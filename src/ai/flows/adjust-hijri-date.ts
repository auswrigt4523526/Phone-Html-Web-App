// src/ai/flows/adjust-hijri-date.ts
'use server';

/**
 * @fileOverview Adjusts the Hijri date based on user input or a new Georgian date.
 *
 * - adjustHijriDate - A function that adjusts the Hijri date.
 * - AdjustHijriDateInput - The input type for the adjustHijriDate function.
 * - AdjustHijriDateOutput - The return type for the adjustHijriDate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustHijriDateInputSchema = z.object({
  newGeorgianDate: z
    .string()
    .optional()
    .describe('The new Georgian date to adjust the Hijri date to (DD-MMM-YYYY).'),
  manualHijriAdjustment: z
    .number()
    .optional()
    .describe('Manual adjustment to the Hijri date (in days).'),
});

export type AdjustHijriDateInput = z.infer<typeof AdjustHijriDateInputSchema>;

const AdjustHijriDateOutputSchema = z.object({
  adjustedHijriDate: z
    .string()
    .describe('The adjusted Hijri date in DD-MMM-YYYY format.'),
});

export type AdjustHijriDateOutput = z.infer<typeof AdjustHijriDateOutputSchema>;

export async function adjustHijriDate(input: AdjustHijriDateInput): Promise<AdjustHijriDateOutput> {
  return adjustHijriDateFlow(input);
}

const adjustHijriDatePrompt = ai.definePrompt({
  name: 'adjustHijriDatePrompt',
  input: {schema: AdjustHijriDateInputSchema},
  output: {schema: AdjustHijriDateOutputSchema},
  prompt: `You are a date conversion expert specializing in converting Georgian dates to Hijri dates and adjusting Hijri dates based on user input.

  Given the following information, determine the adjusted Hijri date:

  {% if newGeorgianDate %}
  New Georgian Date: {{{newGeorgianDate}}}
  {% endif %}

  {% if manualHijriAdjustment %}
  Manual Hijri Adjustment (in days): {{{manualHijriAdjustment}}}
  {% endif %}

  Return the adjusted Hijri date in DD-MMM-YYYY format.
  If newGeorgianDate is provided, calculate the corresponding Hijri date. If manualHijriAdjustment is provided, adjust the current Hijri date by the specified number of days.
  If both are provided, prioritize the newGeorgianDate and calculate the Hijri date based on that.
  If neither are provided, return an error message indicating that at least one input is required.
  `,
});

const adjustHijriDateFlow = ai.defineFlow(
  {
    name: 'adjustHijriDateFlow',
    inputSchema: AdjustHijriDateInputSchema,
    outputSchema: AdjustHijriDateOutputSchema,
  },
  async input => {
    if (!input.newGeorgianDate && input.manualHijriAdjustment === undefined) {
      throw new Error(
        'At least one of newGeorgianDate or manualHijriAdjustment must be provided.'
      );
    }
    const {output} = await adjustHijriDatePrompt(input);
    return output!;
  }
);
