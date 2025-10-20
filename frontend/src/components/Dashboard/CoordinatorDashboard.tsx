import React from 'react';
import useAuth from '../../hooks/useAuth';
import Button from '../ui/Button';
import Avatar from '../ThreeHelpers/Avatar';

const CoordinatorDashboard: React.FC = () => {
    const { user } = useAuth();

    const handleEventAssignment = (eventId: string) => {
        // Logic for assigning volunteers to events
    };

    const handleViewVolunteers = () => {
        // Logic for viewing the list of volunteers
    };

    return (
        <div className="coordinator-dashboard">
            <h1>Coordinator Dashboard</h1>
            <div className="volunteer-management">
                <h2>Manage Volunteers</h2>
                <Button onClick={handleViewVolunteers}>View Volunteers</Button>
                {/* Additional volunteer management features can be added here */}
            </div>
            <div className="event-assignment">
                <h2>Event Assignment</h2>
                {/* Render a list of events with options to assign volunteers */}
                {/* Example: <EventList onAssign={handleEventAssignment} /> */}
            </div>
            <div className="user-info">
                <h2>Your Profile</h2>
                <Avatar modelPath="/models/avatar.glb" position={[0,0,0]} />
                <p>Name: {user ? user.name : ''}</p>
                <p>Email: {user ? user.email : ''}</p>
            </div>
        </div>
    );
};

export default CoordinatorDashboard;