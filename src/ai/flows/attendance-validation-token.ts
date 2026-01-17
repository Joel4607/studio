// This file implements the Genkit flow for validating student attendance using QR code validity.

'use server';

/**
 * @fileOverview Validates student attendance based on the QR code validity.
 *
 * - validateAttendanceToken - A function that validates the attendance token.
 * - ValidateAttendanceTokenInput - The input type for the validateAttendanceToken function.
 * - ValidateAttendanceTokenOutput - The return type for the validateAttendanceToken function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateAttendanceTokenInputSchema = z.object({
  qrToken: z.string().describe('The QR code token scanned by the student.'),
});
export type ValidateAttendanceTokenInput = z.infer<typeof ValidateAttendanceTokenInputSchema>;

const ValidateAttendanceTokenOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the QR code token is valid.'),
});
export type ValidateAttendanceTokenOutput = z.infer<typeof ValidateAttendanceTokenOutputSchema>;

export async function validateAttendanceToken(input: ValidateAttendanceTokenInput): Promise<ValidateAttendanceTokenOutput> {
  return validateAttendanceTokenFlow(input);
}

const validateAttendanceTokenPrompt = ai.definePrompt({
  name: 'validateAttendanceTokenPrompt',
  input: {schema: ValidateAttendanceTokenInputSchema},
  output: {schema: ValidateAttendanceTokenOutputSchema},
  prompt: `You are an attendance validation expert.
  You will determine if the provided QR code token is valid.
  Consider a valid token to be any non-empty string.

  QR Token: {{{qrToken}}}

  Determine if the token is valid and set the isValid output field accordingly.
`,
});

const validateAttendanceTokenFlow = ai.defineFlow(
  {
    name: 'validateAttendanceTokenFlow',
    inputSchema: ValidateAttendanceTokenInputSchema,
    outputSchema: ValidateAttendanceTokenOutputSchema,
  },
  async input => {
    const {output} = await validateAttendanceTokenPrompt(input);
    return output!;
  }
);
