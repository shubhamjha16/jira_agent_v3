import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-assignee.ts';
import '@/ai/flows/process-ticket-details.ts';
import '@/ai/flows/generate-ticket-debrief.ts';