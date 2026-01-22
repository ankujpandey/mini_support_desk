const ticketService = require('../services/ticket.service');
const {
    createTicketSchema,
    updateTicketSchema
} = require('../schema/ticket.schema');


exports.createTicket = async (req, res, next) => {
    try {
        const payload = createTicketSchema.parse(req.body);
        const ticket = await ticketService.createTicket(payload);
        res.status(201).json(ticket);
    } catch (err) {
        next(err);
    }
};

exports.getTickets = async (req, res, next) => {
    try {
        const {
            q,
            status,
            priority,
            sort = 'newest',
            page = 1,
            limit = 10
        } = req.query;
        
        const tickets = await ticketService.getTickets({
            q,
            status,
            priority,
            sort,
            page: Number(page),
            limit: Number(limit)
        });
        
        res.json(tickets);
    } catch (err) {
        next(err);
    }
};

exports.getTicketById = async (req, res, next) => {
    try {
        const ticket = await ticketService.getTicketById(req.params.id);
        res.json(ticket);
    } catch (err) {
        next(err);
    }
};

exports.updateTicket = async (req, res, next) => {
    try {
        const payload = updateTicketSchema.parse(req.body);
        const ticket = await ticketService.updateTicket(
            req.params.id,
            payload
        );
        res.json(ticket);
    } catch (err) {
        next(err);
    }
}; 