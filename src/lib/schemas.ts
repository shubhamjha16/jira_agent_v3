import { z } from 'zod';

export const NewTicketSchema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters long.'),
});

export const NewEmployeeSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters long.'),
    role: z.string().min(2, 'Role must be at least 2 characters long.'),
    qualifications: z.string().min(2, 'Please list at least one qualification.'),
    availability: z.enum(['Available', 'Busy', 'On Vacation']),
});
