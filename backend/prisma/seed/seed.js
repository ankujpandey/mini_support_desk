const { PrismaClient } = require('@prisma/client');
const tickets = require('./tickets.json');
const comments = require('./comments.json');

const prisma = new PrismaClient();

async function seed() {
    console.log('🌱 Seeding database...');
    
    // To clean existing data
    await prisma.comment.deleteMany();
    await prisma.ticket.deleteMany();
    
    for (const ticket of tickets) {
        const createdTicket = await prisma.ticket.create({
            data: ticket
        }); 
        
        // To add 2 random comments per ticket
        const randomComments = comments
        .sort(() => 0.5 - Math.random())
        .slice(0, 2);
        
        for (const comment of randomComments) {
            await prisma.comment.create({
                data: {
                    ...comment,
                    ticketId: createdTicket.id
                }
            });
        }
    }
    
    console.log('✅ Seed data inserted successfully');
}

seed()
    .catch((err) => {
        console.error('Seeding failed:', err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
