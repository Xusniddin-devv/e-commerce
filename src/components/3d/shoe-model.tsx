"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

interface ShoeModelProps {
    modelPath: string;
    scrollRef?: React.MutableRefObject<number>;
    scale?: number;
    position?: [number, number, number];
    rotation?: [number, number, number];
}

export function ShoeModel({
    modelPath,
    scrollRef,
    scale = 1,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
}: ShoeModelProps) {
    const meshRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF(modelPath);

    useFrame((state) => {
        if (!meshRef.current) return;

        // Read scroll progress directly from ref for performance (no re-renders)
        const progress = scrollRef?.current || 0;

        // Cinematic rotation based on scroll
        const baseRotation = progress * Math.PI * 2;
        meshRef.current.rotation.y = baseRotation + rotation[1];

        // Subtle floating animation independent of scroll
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;

        // Scale handled by CSS/GSAP on parent container for better performance
        meshRef.current.scale.setScalar(scale);
    });

    return (
        <group ref={meshRef} position={position} rotation={rotation}>
            <primitive object={scene.clone()} />
        </group>
    );
}

export function ShoeSceneLighting() {
    return (
        <>
            <directionalLight
                position={[5, 5, 5]}
                intensity={2}
                color="#fff5e6"
                castShadow
                shadow-mapSize={[2048, 2048]}
            />
            <directionalLight
                position={[-5, 3, -5]}
                intensity={1.5}
                color="#8b5cf6"
            />
            <directionalLight
                position={[0, -3, -5]}
                intensity={1}
                color="#06b6d4"
            />
            <ambientLight intensity={0.3} color="#ffffff" />
            <spotLight
                position={[0, 10, 0]}
                angle={0.3}
                penumbra={1}
                intensity={1}
                color="#ffffff"
                castShadow
            />
        </>
    );
}

useGLTF.preload("/3d/redNike.glb");
useGLTF.preload("/3d/pink.glb");

export default ShoeModel;
