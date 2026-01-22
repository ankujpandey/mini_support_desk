const commentRepo = require('../repositories/comment.repository');
const ticketRepo = require('../repositories/ticket.repository');

const addComment = async (ticketId, data) => {
    const ticket = await ticketRepo.findById(ticketId);
    if (!ticket) {
        const error = new Error('Ticket not found');
        error.statusCode = 404;
        throw error;
    }
    
    return commentRepo.create({
        ...data,
        ticketId
    });
};

const getCommentsByTicket = async (ticketId, query) => {
    const ticket = await ticketRepo.findById(ticketId);
    if (!ticket) {
        const error = new Error('Ticket not found');
        error.statusCode = 404;
        throw error;
    }
    
    return commentRepo.findByTicketId(ticketId, query);
};


module.exports = {
    addComment,
    getCommentsByTicket
}