const { z } = require('zod');

const createTicketSchema = z.object({
    title: z.string().min(5).max(80),
    description: z.string().min(20).max(2000),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH'])
});

const updateTicketSchema = z.object({
    title: z.string().min(5).max(80).optional(),
    description: z.string().min(20).max(2000).optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED']).optional()
});

module.exports = {
    createTicketSchema,
    updateTicketSchema
};
