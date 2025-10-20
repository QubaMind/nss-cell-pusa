interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'Member' | 'Volunteer' | 'Coordinator' | 'Admin' | 'Super Admin';
    avatarUrl?: string;
    skills?: string[];
    eventsAttended?: string[];
}

interface Event {
    id: string;
    name: string;
    date: Date;
    location: string;
    attendees: User[];
    description?: string;
}

interface Complaint {
    id: string;
    userId: string;
    message: string;
    status: 'New' | 'In Progress' | 'Resolved';
    createdAt: Date;
}

interface FinanceRecord {
    id: string;
    type: 'Income' | 'Expense';
    amount: number;
    date: Date;
    description?: string;
}

interface DashboardData {
    totalMembers: number;
    totalEvents: number;
    totalComplaints: number;
    finances: {
        income: number;
        expenses: number;
        balance: number;
    };
}

interface EmailTemplate {
    subject: string;
    body: string;
    to: string;
}