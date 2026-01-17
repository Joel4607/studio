'use server';

/**
 * @fileOverview A Genkit flow that combines GPS location and QR token validity checks for attendance validation.
 *
 * - attendanceValidationCombined - A function that validates attendance based on GPS proximity and QR token validity.
 * - AttendanceValidationCombinedInput - The input type for the attendanceValidationCombined function.
 * - AttendanceValidationCombinedOutput - The return type for the attendanceValidationCombined function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AttendanceValidationCombinedInputSchema = z.object({
  studentLatitude: z.number().describe('The latitude of the student.'),
  studentLongitude: z.number().describe('The longitude of the student.'),
  lecturerLatitude: z.number().describe('The latitude of the lecturer (classroom anchor).'),
  lecturerLongitude: z.number().describe('The longitude of the lecturer (classroom anchor).'),
  qrToken: z.string().describe('The QR token to validate.'),
});
export type AttendanceValidationCombinedInput = z.infer<typeof AttendanceValidationCombinedInputSchema>;

const AttendanceValidationCombinedOutputSchema = z.object({
  isValidAttendance: z.boolean().describe('Whether the attendance is valid based on GPS proximity and QR token validity.'),
  proximityMessage: z.string().describe('Message indicating whether the student is within the required proximity.'),
  tokenValidityMessage: z.string().describe('Message indicating whether the QR token is valid.'),
});
export type AttendanceValidationCombinedOutput = z.infer<typeof AttendanceValidationCombinedOutputSchema>;

export async function attendanceValidationCombined(input: AttendanceValidationCombinedInput): Promise<AttendanceValidationCombinedOutput> {
  return attendanceValidationCombinedFlow(input);
}

const attendanceValidationCombinedPrompt = ai.definePrompt({
  name: 'attendanceValidationCombinedPrompt',
  input: {schema: AttendanceValidationCombinedInputSchema},
  output: {schema: AttendanceValidationCombinedOutputSchema},
  prompt: `You are an attendance validation expert.

You will receive the student's GPS coordinates, the lecturer's GPS coordinates (classroom anchor), and a QR token.

You must determine if the student's attendance is valid based on the following criteria:

1.  GPS Proximity: The student must be within a 30-meter radius of the lecturer's location.
2.  QR Token Validity: The QR token must be valid (assume that any non-empty string is a valid QR code).

Based on these factors, determine if the attendance is valid and set the isValidAttendance output field appropriately.
Also, return messages to indicate whether the student is within the required proximity and whether the QR token is valid.

Student Latitude: {{studentLatitude}}
Student Longitude: {{studentLongitude}}
Lecturer Latitude: {{lecturerLatitude}}
Lecturer Longitude: {{lecturerLongitude}}
QR Token: {{qrToken}}`,
});

const attendanceValidationCombinedFlow = ai.defineFlow(
  {
    name: 'attendanceValidationCombinedFlow',
    inputSchema: AttendanceValidationCombinedInputSchema,
    outputSchema: AttendanceValidationCombinedOutputSchema,
  },
  async input => {
    const {output} = await attendanceValidationCombinedPrompt(input);
    return output!;
  }
);
