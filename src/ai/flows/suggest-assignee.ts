'use server';

/**
 * @fileOverview AI-powered employee suggestion agent for ticket assignments.
 *
 * - suggestAssignee - A function that suggests the best employee for a given ticket.
 * - SuggestAssigneeInput - The input type for the suggestAssignee function.
 * - SuggestAssigneeOutput - The return type for the suggestAssignee function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAssigneeInputSchema = z.object({
  ticketDetails: z.string().describe('Details of the ticket including summary and description.'),
  employeeQualifications: z.string().describe('Qualifications of the employee.'),
  employeeAvailability: z.string().describe('Availability of the employee.'),
});
export type SuggestAssigneeInput = z.infer<typeof SuggestAssigneeInputSchema>;

const SuggestAssigneeOutputSchema = z.object({
  suggestedEmployee: z.string().describe('The name of the suggested employee.'),
  reasoning: z.string().describe('Reasoning for suggesting the employee.'),
});
export type SuggestAssigneeOutput = z.infer<typeof SuggestAssigneeOutputSchema>;

export async function suggestAssignee(input: SuggestAssigneeInput): Promise<SuggestAssigneeOutput> {
  return suggestAssigneeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAssigneePrompt',
  input: {schema: SuggestAssigneeInputSchema},
  output: {schema: SuggestAssigneeOutputSchema},
  prompt: `You are an expert in employee assignment for IT tickets.
  Given the following ticket details, employee qualifications, and employee availability,
  determine the most suitable employee to assign to the ticket.

  Ticket Details: {{{ticketDetails}}}
  Employee Qualifications: {{{employeeQualifications}}}
  Employee Availability: {{{employeeAvailability}}}

  Provide the name of the suggested employee and a brief explanation of why they are the best fit.
  Make sure to return the data in JSON format.
  `,
});

const suggestAssigneeFlow = ai.defineFlow(
  {
    name: 'suggestAssigneeFlow',
    inputSchema: SuggestAssigneeInputSchema,
    outputSchema: SuggestAssigneeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
