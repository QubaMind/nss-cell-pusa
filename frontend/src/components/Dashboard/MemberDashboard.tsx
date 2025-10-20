import React from 'react';
import useAuth from '../../hooks/useAuth';
import Avatar from '../ThreeHelpers/Avatar';
import Button from '../ui/Button';

const MemberDashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="member-dashboard">
            <h1 className="text-3xl font-bold">Welcome, {user?.firstName}!</h1>
            <div className="avatar-container">
                <Avatar modelPath="/models/avatar.glb" position={[0,0,0]} />
            </div>
            <div className="events-section">
                <h2 className="text-2xl">Upcoming Events</h2>
                {/* Placeholder for upcoming events list */}
                <ul className="events-list">
                    {/* Map through events and display them here */}
                </ul>
            </div>
            <div className="achievements-section">
                <h2 className="text-2xl">Your Achievements</h2>
                {/* Placeholder for achievements list */}
                <ul className="achievements-list">
                    {/* Map through achievements and display them here */}
                </ul>
            </div>
            <Button onClick={() => {/* Navigate to events page */}}>
                View More Events
            </Button>
        </div>
    );
};

export default MemberDashboard;