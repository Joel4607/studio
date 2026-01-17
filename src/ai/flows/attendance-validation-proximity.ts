'use server';

/**
 * @fileOverview Validates student attendance based on GPS proximity to the lecturer's location.
 *
 * - validateAttendanceProximity - A function that validates student attendance based on proximity.
 * - ValidateAttendanceProximityInput - The input type for the validateAttendanceProximity function.
 * - ValidateAttendanceProximityOutput - The return type for the validateAttendanceProximity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateAttendanceProximityInputSchema = z.object({
  lecturerLatitude: z
    .number()
    .describe('The latitude of the lecturer when the session started.'),
  lecturerLongitude: z
    .number()
    .describe('The longitude of the lecturer when the session started.'),
  studentLatitude: z.number().describe('The latitude of the student scanning the QR code.'),
  studentLongitude: z.number().describe('The longitude of the student scanning the QR code.'),
});
export type ValidateAttendanceProximityInput = z.infer<typeof ValidateAttendanceProximityInputSchema>;

const ValidateAttendanceProximityOutputSchema = z.object({
  isValid: z
    .boolean()
    .describe(
      'Whether the student is within a 30-meter radius of the lecturer. True if within the radius, false otherwise.'
    ),
  distance: z.number().describe('The distance in meters between the lecturer and the student.'),
});
export type ValidateAttendanceProximityOutput = z.infer<typeof ValidateAttendanceProximityOutputSchema>;

// Function to calculate distance between two coordinates in meters
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // Radius of the earth in meters
  const φ1 = (lat1 * Math.PI) / 180; // φ, λ in radians
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const d = R * c;
  return d;
}

export async function validateAttendanceProximity(
  input: ValidateAttendanceProximityInput
): Promise<ValidateAttendanceProximityOutput> {
  return validateAttendanceProximityFlow(input);
}

const validateAttendanceProximityFlow = ai.defineFlow(
  {
    name: 'validateAttendanceProximityFlow',
    inputSchema: ValidateAttendanceProximityInputSchema,
    outputSchema: ValidateAttendanceProximityOutputSchema,
  },
  async input => {
    const distance = calculateDistance(
      input.lecturerLatitude,
      input.lecturerLongitude,
      input.studentLatitude,
      input.studentLongitude
    );
    const isValid = distance <= 30; // 30-meter radius

    return {
      isValid: isValid,
      distance: distance,
    };
  }
);
