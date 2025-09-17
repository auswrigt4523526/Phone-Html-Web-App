// src/app/actions/hijri-actions.ts
'use server';

import { adjustHijriDate, AdjustHijriDateInput, AdjustHijriDateOutput } from '@/ai/flows/adjust-hijri-date';

type ActionResult = {
    success: true;
    data: AdjustHijriDateOutput;
} | {
    success: false;
    error: string;
};

export async function adjustHijriDateAction(input: AdjustHijriDateInput): Promise<ActionResult> {
    try {
        // The AI flow is the source of truth for date adjustments as per the requirements.
        const result = await adjustHijriDate(input);
        return { success: true, data: result };
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred while adjusting the date.';
        console.error("Hijri Adjustment Error:", errorMessage);
        return { success: false, error: errorMessage };
    }
}
