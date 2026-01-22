const ticketRepo = require('../repositories/ticket.repository');

const createTicket = (data) => {
    return ticketRepo.create(data);
};

const getTicketById = async (id) => {
    const ticket = await ticketRepo.findById(id);
    if (!ticket) {
        const error = new Error('Ticket not found');
        error.statusCode = 404;
        throw error;
    }
    return ticket;
};

const updateTicket = async (id, data) => {
    return ticketRepo.update(id, data);
};

const getTickets = (query) => {
    return ticketRepo.findMany(query);
};

module.exports = {
    createTicket,
    getTicketById,
    updateTicket,
    getTickets
}
