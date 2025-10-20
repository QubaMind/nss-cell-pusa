import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import SuperAdminDashboard from '../components/Dashboard/SuperAdminDashboard';
import CoordinatorDashboard from '../components/Dashboard/CoordinatorDashboard';
import MemberDashboard from '../components/Dashboard/MemberDashboard';
import useAuth from '../hooks/useAuth';

const DashboardScene: React.FC = () => {
    const { user } = useAuth();

    const renderDashboard = () => {
        switch (user?.role) {
            case 'Super Admin':
                return <SuperAdminDashboard />;
            case 'Coordinator':
                return <CoordinatorDashboard />;
            case 'Member':
                return <MemberDashboard />;
            default:
                return null;
        }
    };

    return (
        <Canvas>
            <OrbitControls />
            {renderDashboard()}
        </Canvas>
    );
};

export default DashboardScene;