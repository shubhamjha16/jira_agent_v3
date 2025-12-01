'use server';

/**
 * @fileOverview A Genkit flow that generates a natural language debriefing for an assignee of a ticket.
 *
 * - generateTicketDebrief - A function that generates the ticket debrief.
 * - GenerateTicketDebriefInput - The input type for the generateTicketDebrief function.
 * - GenerateTicketDebriefOutput - The return type for the generateTicketDebrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTicketDebriefInputSchema = z.object({
  ticketDescription: z.string().describe('The full description of the ticket.'),
  ticketSummary: z.string().describe('A one-sentence summary of the ticket.'),
  assigneeName: z.string().describe('The name of the employee the ticket is assigned to.'),
  assignmentReasoning: z.string().describe('The reasoning behind the ticket assignment.'),
});
export type GenerateTicketDebriefInput = z.infer<typeof GenerateTicketDebriefInputSchema>;

const GenerateTicketDebriefOutputSchema = z.object({
  debriefing: z.string().describe('A natural language debriefing summarizing the ticket details and assignment reasoning.'),
});
export type GenerateTicketDebriefOutput = z.infer<typeof GenerateTicketDebriefOutputSchema>;

export async function generateTicketDebrief(input: GenerateTicketDebriefInput): Promise<GenerateTicketDebriefOutput> {
  return generateTicketDebriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTicketDebriefPrompt',
  input: {schema: GenerateTicketDebriefInputSchema},
  output: {schema: GenerateTicketDebriefOutputSchema},
  prompt: `You are an AI assistant tasked with generating a debriefing for an employee who has been assigned a new IT ticket.

  The debriefing should be concise and informative, summarizing the key details of the ticket and the reason for the assignment.

  Use the following information to generate the debriefing:

  Ticket Description: {{{ticketDescription}}}
  Ticket Summary: {{{ticketSummary}}}
  Assignee Name: {{{assigneeName}}}
  Assignment Reasoning: {{{assignmentReasoning}}}

  Debriefing:`,
});

const generateTicketDebriefFlow = ai.defineFlow(
  {
    name: 'generateTicketDebriefFlow',
    inputSchema: GenerateTicketDebriefInputSchema,
    outputSchema: GenerateTicketDebriefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
