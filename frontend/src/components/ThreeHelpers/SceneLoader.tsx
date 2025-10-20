import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

const SceneLoader: React.FC<{ sceneUrl: string }> = ({ sceneUrl }) => {
    const mountRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        
        if (mountRef.current) {
            renderer.setSize(window.innerWidth, window.innerHeight);
            mountRef.current.appendChild(renderer.domElement);
        }

    const loader = new GLTFLoader();
        loader.load(sceneUrl, (gltf) => {
            scene.add(gltf.scene);
            renderer.render(scene, camera);
        }, undefined, (error) => {
            console.error('An error happened', error);
        });

        camera.position.z = 5;

        const animate = () => {
            requestAnimationFrame(animate);
            renderer.render(scene, camera);
        };

        animate();

        return () => {
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, [sceneUrl]);

    return <div ref={mountRef} />;
};

export default SceneLoader;