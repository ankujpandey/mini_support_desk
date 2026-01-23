import { z } from 'zod';

export const createTicketSchema = z.object({
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(80, 'Title must be at max 80 characters'),

  description: z
    .string()
    .min(20, 'Description must be at least 20 characters')
    .max(2000, 'Description must be at max 2000 characters'),

  priority: z.enum(['LOW', 'MEDIUM', 'HIGH'])
});

export type CreateTicketFormValues =
  z.infer<typeof createTicketSchema>;
