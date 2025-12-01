'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { addEmployee, addTicket, getEmployees, updateTicket } from '@/lib/data';
import { NewTicketSchema, NewEmployeeSchema } from '@/lib/schemas';
import type { TicketPriority, TicketStatus } from '@/lib/types';
import { processTicketDetails } from '@/ai/flows/process-ticket-details';
import { suggestAssignee } from '@/ai/flows/suggest-assignee';

type CreateTicketState = {
  message: string | null;
  error?: string;
  fieldErrors?: {
    description?: string[];
  };
};

export async function createTicketAction(
  prevState: CreateTicketState,
  formData: FormData
): Promise<CreateTicketState> {
  const validatedFields = NewTicketSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { description } = validatedFields.data;

  try {
    // 1. AI Ticket Processing
    const processedDetails = await processTicketDetails({ ticketDescription: description });

    // 2. AI-Powered Assignment
    const employees = await getEmployees();
    const employeeQualifications = employees.map(e => `${e.name} (${e.role}): ${e.qualifications.join(', ')}`).join('\n');
    const employeeAvailability = employees.map(e => `${e.name}: ${e.availability}`).join('\n');
    
    const suggested = await suggestAssignee({
      ticketDetails: `Summary: ${processedDetails.summary}. Description: ${description}`,
      employeeQualifications,
      employeeAvailability,
    });
    
    const assignee = employees.find(e => e.name === suggested.suggestedEmployee);

    // 3. Create ticket in DB
    await addTicket({
      description,
      summary: processedDetails.summary,
      priority: processedDetails.priority,
      status: 'To Do',
      assigneeId: assignee?.id || null,
    });

    revalidatePath('/');
    return { message: `Ticket created successfully and assigned to ${assignee?.name || 'unassigned'}.` };

  } catch (e) {
    console.error(e);
    return { message: null, error: 'An unexpected error occurred. Could not create ticket.' };
  }
}

export async function updateTicketStatusAction(ticketId: string, status: TicketStatus) {
  await updateTicket(ticketId, { status });
  revalidatePath('/');
  revalidatePath(`/tickets/${ticketId}`);
}

export async function updateTicketPriorityAction(ticketId:string, priority: TicketPriority) {
  await updateTicket(ticketId, { priority });
  revalidatePath('/');
  revalidatePath(`/tickets/${ticketId}`);
}

export async function updateTicketAssigneeAction(ticketId: string, assigneeId: string) {
  await updateTicket(ticketId, { assigneeId });
  revalidatePath('/');
  revalidatePath(`/tickets/${ticketId}`);
}


type CreateEmployeeState = {
  message: string | null;
  error?: string;
  fieldErrors?: z.ZodFormattedError<z.infer<typeof NewEmployeeSchema>>;
};

export async function createEmployeeAction(prevState: CreateEmployeeState, formData: FormData): Promise<CreateEmployeeState> {
    const validatedFields = NewEmployeeSchema.safeParse({
        name: formData.get('name'),
        role: formData.get('role'),
        qualifications: formData.get('qualifications'),
        availability: formData.get('availability'),
    });

    if (!validatedFields.success) {
        return {
            message: 'Validation failed.',
            fieldErrors: validatedFields.error.format(),
        };
    }

    try {
        const { name, role, qualifications, availability } = validatedFields.data;
        await addEmployee({
            name,
            role,
            qualifications: qualifications.split(',').map(q => q.trim()),
            availability,
        });

        revalidatePath('/employees');
        return { message: 'Employee added successfully.' };
    } catch (e) {
        console.error(e);
        return { message: null, error: 'Failed to add employee.' };
    }
}
