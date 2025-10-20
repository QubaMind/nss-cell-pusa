import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
    // Seed members
    const members = await prisma.member.createMany({
        data: [
            { name: 'Alice', email: 'alice@example.com', role: 'Member' },
            { name: 'Bob', email: 'bob@example.com', role: 'Volunteer' },
            { name: 'Charlie', email: 'charlie@example.com', role: 'Coordinator' },
            { name: 'David', email: 'david@example.com', role: 'Admin' },
            { name: 'Eve', email: 'eve@example.com', role: 'Super Admin' },
        ],
    });

    console.log(`Seeded ${members.count} members`);

    // Seed events
    const events = await prisma.event.createMany({
        data: [
            { title: '3D Registration Workshop', date: new Date('2023-12-01'), location: 'Event Hall 1' },
            { title: 'Volunteer Training', date: new Date('2023-12-05'), location: 'Event Hall 2' },
            { title: 'Annual Meeting', date: new Date('2023-12-10'), location: 'Main Auditorium' },
        ],
    });

    console.log(`Seeded ${events.count} events`);

    // Seed complaints
    const complaints = await prisma.complaint.createMany({
        data: [
            { description: 'Issue with event registration', status: 'Resolved' },
            { description: 'Need more volunteers for the upcoming event', status: 'In Progress' },
        ],
    });

    console.log(`Seeded ${complaints.count} complaints`);
}

seed()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });