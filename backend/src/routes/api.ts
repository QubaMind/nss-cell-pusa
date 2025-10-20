import { Router } from 'express';
import { register, login } from '../controllers/auth.controller';
import { createMember, getMembers } from '../controllers/members.controller';
import { createEvent, getEvents } from '../controllers/events.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Auth routes
router.post('/auth/register', register);
router.post('/auth/login', login);

// Member routes
router.post('/members', authenticate, createMember);
router.get('/members', authenticate, getMembers);

// Event routes
router.post('/events', authenticate, createEvent);
router.get('/events', authenticate, getEvents);

export default router;