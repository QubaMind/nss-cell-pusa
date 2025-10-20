import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lobby from './scenes/Lobby';
import DashboardScene from './scenes/DashboardScene';
import EventHall from './scenes/EventHall';
import AvatarScene from './scenes/AvatarScene';

const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Lobby />} />
                <Route path="/dashboard" element={<DashboardScene />} />
                <Route path="/event-hall" element={<EventHall />} />
                <Route path="/avatars" element={<AvatarScene />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;