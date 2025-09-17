// src/ai/flows/adjust-hijri-date.ts
'use server';

/**
 * @fileOverview Adjusts the Hijri date based on user input.
 *
 * - adjustHijriDate - A function that adjusts the Hijri date.
 * - AdjustHijriDateInput - The input type for the adjustHijriDate function.
 * - AdjustHijriDateOutput - The return type for the adjustHijriDate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustHijriDateInputSchema = z.object({
  currentHijriDate: z
    .string()
    .describe('The current Hijri date (e.g., "14 Ramadan 1445").'),
  manualHijriAdjustment: z
    .number()
    .describe('Manual adjustment to the Hijri date (in days).'),
});

export type AdjustHijriDateInput = z.infer<typeof AdjustHijriDateInputSchema>;

const AdjustHijriDateOutputSchema = z.object({
  adjustedHijriDate: z
    .string()
    .describe('The adjusted Hijri date in "DD MMMM YYYY" format without "AH". For example, "15 Ramadan 1445".'),
});

export type AdjustHijriDateOutput = z.infer<typeof AdjustHijriDateOutputSchema>;

export async function adjustHijriDate(input: AdjustHijriDateInput): Promise<AdjustHijriDateOutput> {
  return adjustHijriDateFlow(input);
}

const adjustHijriDatePrompt = ai.definePrompt({
  name: 'adjustHijriDatePrompt',
  input: {schema: AdjustHijriDateInputSchema},
  output: {schema: AdjustHijriDateOutputSchema},
  prompt: `You are a date adjustment expert specializing in Hijri dates.

  Given the following information, determine the adjusted Hijri date:

  Current Hijri Date: {{{currentHijriDate}}}
  Manual Hijri Adjustment (in days): {{{manualHijriAdjustment}}}

  Adjust the current Hijri date by the specified number of days and return the result in "DD MMMM YYYY" format without "AH". For example, "15 Ramadan 1445".
  `,
});

const adjustHijriDateFlow = ai.defineFlow(
  {
    name: 'adjustHijriDateFlow',
    inputSchema: AdjustHijriDateInputSchema,
    outputSchema: AdjustHijriDateOutputSchema,
  },
  async input => {
    const {output} = await adjustHijriDatePrompt(input);
    return output!;
  }
);
