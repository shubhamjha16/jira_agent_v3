'use server';

/**
 * @fileOverview An AI flow for processing ticket details, generating a concise summary, and determining the priority.
 *
 * - processTicketDetails - A function that processes the ticket details.
 * - ProcessTicketDetailsInput - The input type for the processTicketDetails function.
 * - ProcessTicketDetailsOutput - The return type for the processTicketDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessTicketDetailsInputSchema = z.object({
  ticketDescription: z.string().describe('The detailed description of the ticket.'),
});
export type ProcessTicketDetailsInput = z.infer<typeof ProcessTicketDetailsInputSchema>;

const ProcessTicketDetailsOutputSchema = z.object({
  summary: z.string().describe('A concise one-sentence summary of the ticket.'),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).describe('The priority of the ticket.'),
});
export type ProcessTicketDetailsOutput = z.infer<typeof ProcessTicketDetailsOutputSchema>;

export async function processTicketDetails(input: ProcessTicketDetailsInput): Promise<ProcessTicketDetailsOutput> {
  return processTicketDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'processTicketDetailsPrompt',
  input: {schema: ProcessTicketDetailsInputSchema},
  output: {schema: ProcessTicketDetailsOutputSchema},
  prompt: `You are an AI assistant that helps to process IT support tickets.

  Given the following ticket description, generate a concise one-sentence summary and determine its priority (Low, Medium, High, or Urgent).

  Ticket Description: {{{ticketDescription}}}

  Summary:
  Priority:`, // The output schema descriptions are used to guide the LLM output.
});

const processTicketDetailsFlow = ai.defineFlow(
  {
    name: 'processTicketDetailsFlow',
    inputSchema: ProcessTicketDetailsInputSchema,
    outputSchema: ProcessTicketDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
