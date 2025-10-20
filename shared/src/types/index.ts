// This file defines shared TypeScript types and interfaces used across frontend and backend.

export interface Member {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'Member' | 'Volunteer' | 'Coordinator' | 'Admin';
    avatarUrl?: string;
    eventsAttended: string[];
}

export interface Event {
    id: string;
    name: string;
    date: Date;
    location: string;
    attendees: string[]; // Array of member IDs
}

export interface Complaint {
    id: string;
    memberId: string;
    description: string;
    status: 'New' | 'In Progress' | 'Resolved';
    createdAt: Date;
}

export interface DashboardData {
    totalMembers: number;
    totalEvents: number;
    totalComplaints: number;
    attendanceStats: {
        [eventId: string]: number; // Event ID mapped to attendance count
    };
}

export interface EmailTemplate {
    subject: string;
    body: string;
    placeholders: { [key: string]: string }; // Dynamic placeholders for email content
}