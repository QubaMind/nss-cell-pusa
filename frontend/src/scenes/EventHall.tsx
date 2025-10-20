import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const EventHall: React.FC = () => {
    return (
        <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} />
            <OrbitControls />
            {/* Add 3D models and elements for the event hall here */}
            <mesh>
                <boxGeometry args={[5, 5, 5]} />
                <meshStandardMaterial color="lightblue" />
            </mesh>
            {/* Additional 3D elements can be added here */}
        </Canvas>
    );
};

export default EventHall;