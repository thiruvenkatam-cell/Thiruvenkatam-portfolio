"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";

function RotatingApps() {
    const meshRef = useRef<any>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.15;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
        }
    });

    return (
        <group ref={meshRef} rotation={[0, 0, Math.PI / 6]} scale={2.2}>
            {/* Wireframe Globe */}
            <Sphere args={[1, 64, 64]}>
                <meshStandardMaterial
                    color="#f97316"
                    wireframe
                    transparent
                    opacity={0.5}
                    wireframeLinewidth={2}
                />
            </Sphere>

            {/* Inner Globe Glow */}
            <Sphere args={[0.98, 64, 64]}>
                <meshBasicMaterial color="#000000" />
            </Sphere>

            {/* Atmosphere Glow */}
            <Sphere args={[1.05, 64, 64]}>
                <meshBasicMaterial
                    color="#f97316"
                    transparent
                    opacity={0.03}
                    side={1} // BackSide to create outer glow feel
                />
            </Sphere>
        </group>
    );
}

export function ThreeBackground() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-black transition-opacity duration-1000">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <RotatingApps />
            </Canvas>
        </div>
    );
}
