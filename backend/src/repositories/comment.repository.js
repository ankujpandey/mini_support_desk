let { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();


const create = (data) => {
    return prisma.comment.create({ data });
};

const findByTicketId = (ticketId, { page, limit }) => {
    return prisma.comment.findMany({
        where: { ticketId },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit
    });
};


module.exports = {
    create,
    findByTicketId
}