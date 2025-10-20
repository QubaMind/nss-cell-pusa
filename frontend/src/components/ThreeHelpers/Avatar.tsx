import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

interface AvatarProps {
    modelPath: string;
    position: [number, number, number];
}

const Avatar: React.FC<AvatarProps> = ({ modelPath, position }) => {
    const { nodes, materials } = useGLTF(modelPath) as any;

    return (
        <mesh position={position}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial />
        </mesh>
    );
};

export default Avatar;