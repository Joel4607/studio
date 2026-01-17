import { config } from 'dotenv';
config();

import '@/ai/flows/attendance-validation-combined.ts';
import '@/ai/flows/attendance-validation-proximity.ts';
import '@/ai/flows/attendance-validation-token.ts';