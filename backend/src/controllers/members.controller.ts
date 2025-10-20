import { Request, Response } from 'express';
import Member from '../models/member.model';
import EmailService from '../services/email.service';

export const createMember = async (req: Request, res: Response) => {
    try {
        const { name, email, role } = req.body;
    const newMember = await Member.create({ name, email, role });

    // Send welcome email (EmailService is the default export)
    await EmailService.sendWelcomeEmail(newMember.email, newMember.name);
        
        res.status(201).json({ message: 'Member created successfully', member: newMember });
    } catch (error) {
        res.status(500).json({ message: 'Error creating member', error });
    }
};

export const getMembers = async (req: Request, res: Response) => {
    try {
    const members = await Member.findAll();
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving members', error });
    }
};

export const getMemberById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
    const member = await Member.findByPk(id);
        
        if (!member) {
            return res.status(404).json({ message: 'Member not found' });
        }
        
        res.status(200).json(member);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving member', error });
    }
};

export const updateMember = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;
        
    const member = await Member.findByPk(id);
        
        if (!member) {
            return res.status(404).json({ message: 'Member not found' });
        }
        
        // Update the stored member
        const updated = { ...(member as any), name, email, role };
        // replace in store
        const idx = (Member as any)._data.findIndex((m: any) => m.id === id);
        if (idx !== -1) {
            (Member as any)._data[idx] = updated;
        }

        res.status(200).json({ message: 'Member updated successfully', member: updated });
    } catch (error) {
        res.status(500).json({ message: 'Error updating member', error });
    }
};

export const deleteMember = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const member = await Member.findByPk(id);

        if (!member) {
            return res.status(404).json({ message: 'Member not found' });
        }

        // remove from store
        (Member as any)._data = (Member as any)._data.filter((m: any) => m.id !== id);
        res.status(200).json({ message: 'Member deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting member', error });
    }
};