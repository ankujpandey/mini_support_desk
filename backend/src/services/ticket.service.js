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

const deleteTicket = async (id) => {
    const ticket = await ticketRepo.findById(id);
    
    if (!ticket) {
        const error = new Error('Cannot update deleted ticket');
        error.statusCode = 404;
        throw error;
    }
    
    return ticketRepo.softDeleteById(id);
};

module.exports = {
    createTicket,
    getTicketById,
    updateTicket,
    getTickets,
    deleteTicket
}
