"use client";

import { Suspense, useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { ShoeModel, ShoeSceneLighting } from "./shoe-model";

interface ShoeSceneProps {
    modelPath: string;
    scrollRef?: React.MutableRefObject<number>;
    interactive?: boolean;
    autoRotate?: boolean;
    className?: string;
    modelScale?: number;
}

function LoadingFallback() {
    return (
        <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#8b5cf6" wireframe />
        </mesh>
    );
}

export function ShoeScene({
    modelPath,
    scrollRef,
    interactive = false,
    autoRotate = false,
    className = "",
    modelScale = 2.0,
}: ShoeSceneProps) {
    return (
        <div className={`w-full h-full relative ${className}`}>
            <Canvas
                shadows
                dpr={[1, 2]} // Standard DPR range
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                    preserveDrawingBuffer: true,
                }}
                style={{ background: "transparent" }}
            >
                {/* Standard centered camera */}
                <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={45} />

                <Suspense fallback={<LoadingFallback />}>
                    <ShoeSceneLighting />

                    {/* Shoe centered at 0,0,0 - Scale configurable */}
                    <ShoeModel
                        modelPath={modelPath}
                        scrollRef={scrollRef}
                        scale={modelScale}
                        position={[0, -0.3, 0]} /* Slight Y offset to center geometry visually */
                        rotation={[0.1, -0.5, 0]} /* Slight angle for best first impression */
                    />

                    <ContactShadows
                        position={[0, -1.5, 0]}
                        opacity={0.5}
                        scale={10}
                        blur={2.5}
                        far={4}
                        color="#8b5cf6"
                    />

                    <Environment preset="city" />
                </Suspense>

                {interactive && (
                    <OrbitControls
                        enablePan={false}
                        enableZoom={false}
                        autoRotate={autoRotate}
                        autoRotateSpeed={2}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 2}
                    />
                )}
            </Canvas>
        </div>
    );
}

export default ShoeScene;
