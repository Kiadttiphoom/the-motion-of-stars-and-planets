"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, Group, Color } from "three";
import { Html } from "@react-three/drei";
import { useStore } from "@/store/useStore";
import { PlanetData } from "@/data/planets";

interface PlanetProps {
    data: PlanetData;
}

export default function Planet({ data }: PlanetProps) {
    const planetRef = useRef<Mesh>(null);
    const orbitRef = useRef<Group>(null);
    const [hovered, setHovered] = useState(false);

    const setFocusedPlanet = useStore((state) => state.setFocusedPlanet);
    const focusedPlanet = useStore((state) => state.focusedPlanet);

    const isFocused = focusedPlanet === data.name;

    // Orbit rotation
    useFrame((state: any, delta: number) => {
        if (orbitRef.current) {
            orbitRef.current.rotation.y += data.speed * 0.05 * delta;
        }
        if (planetRef.current) {
            planetRef.current.rotation.y += 0.5 * delta; // Self rotation
        }
    });

    return (
        <group>
            {/* Orbital Path (Visual Only) - Thinner and less intrusive */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[data.distance - 0.05, data.distance + 0.05, 128]} />
                <meshBasicMaterial color="#ffffff" opacity={0.05} transparent side={2} />
            </mesh>

            {/* Orbit Group (Rotates around center) */}
            <group ref={orbitRef}>
                {/* Planet Container (Offset by distance) */}
                <group position={[data.distance, 0, 0]}>
                    <mesh
                        ref={planetRef}
                        onClick={(e) => {
                            e.stopPropagation();
                            setFocusedPlanet(data.name);
                        }}
                        onPointerOver={() => {
                            document.body.style.cursor = 'pointer';
                            setHovered(true);
                        }}
                        onPointerOut={() => {
                            document.body.style.cursor = 'auto';
                            setHovered(false);
                        }}
                    >
                        <sphereGeometry args={[data.size, 64, 64]} />
                        <meshStandardMaterial
                            color={data.color}
                            emissive={isFocused || hovered ? data.color : "#000000"}
                            emissiveIntensity={isFocused ? 0.4 : hovered ? 0.2 : 0}
                            metalness={0.2}
                            roughness={0.8}
                        />
                    </mesh>

                    {/* Rings for Saturn/Uranus */}
                    {data.ring && (
                        <mesh rotation={[-Math.PI / 3, 0, 0]}>
                            <torusGeometry args={[data.size * 1.6, data.size * 0.2, 2, 64]} />
                            <meshStandardMaterial color={data.color} opacity={0.6} transparent />
                        </mesh>
                    )}

                    {/* Floating Label (Always visible but small, emphasized on hover) */}
                    {(hovered || isFocused) && (
                        <Html distanceFactor={25} position={[0, data.size + 1.5, 0]} className="pointer-events-none">
                            <div className={`px-2 py-1 flex items-center gap-2 transform transition-all duration-300 ${isFocused ? 'scale-110' : 'scale-100'}`}>
                                <div className="h-[1px] w-4 bg-white/50"></div>
                                <span className="text-white text-[10px] font-mono tracking-widest uppercase text-shadow">
                                    {data.name}
                                </span>
                            </div>
                        </Html>
                    )}
                </group>
            </group>
        </group>
    );
}
