let { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const create = (data) => {
    return prisma.ticket.create({ data });
};

const findById = (id) => {
    return prisma.ticket.findUnique({ where: { id } });
};

const update = (id, data) => {
    return prisma.ticket.update({
        where: { id },
        data
    });
};

const findMany = ({ q, status, priority, page, limit, sort }) => {
    return prisma.ticket.findMany({
        where: {
            AND:
            [
                q ? {
                        OR: [
                        { title: { contains: q, mode: 'insensitive' } },
                        { description: { contains: q, mode: 'insensitive' } }
                        ]
                    }
                : {},
                status ? { status } : {},
                priority ? { priority } : {}
            ]
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
            createdAt: sort === 'oldest' ? 'asc' : 'desc'
        }
    });
};


module.exports = {
    create,
    findById,
    update,
    findMany
}