import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Avatar from '../components/ThreeHelpers/Avatar';

const AvatarScene = () => {
    return (
        <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} />
            <OrbitControls />
            {/* Example of rendering multiple avatars */}
            <Avatar modelPath="/models/avatar.glb" position={[-1.2, 0, 0]} />
            <Avatar modelPath="/models/avatar.glb" position={[1.2, 0, 0]} />
        </Canvas>
    );
};

export default AvatarScene;