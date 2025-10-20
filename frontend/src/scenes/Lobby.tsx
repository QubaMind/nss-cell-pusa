import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useState } from 'react';

const Lobby: React.FC = () => {
    const [role, setRole] = useState<string | null>(null);

    const handleRoleSelection = (selectedRole: string) => {
        setRole(selectedRole);
        // Additional logic for role selection can be added here
    };

    return (
        <div className="lobby-container">
            <Canvas>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <OrbitControls />
                {/* 3D elements can be added here */}
            </Canvas>
            <div className="role-selection">
                <h1>Welcome to the 3D Registration Lobby</h1>
                <button onClick={() => handleRoleSelection('Member')}>Join as Member</button>
                <button onClick={() => handleRoleSelection('Volunteer')}>Volunteer</button>
                <button onClick={() => handleRoleSelection('Staff')}>Join as Staff</button>
            </div>
            {role && <p>You have selected: {role}</p>}
        </div>
    );
};

export default Lobby;