"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import StarField from "./StarField";
import { Suspense } from "react";
import { planets } from "@/data/planets";
import Planet from "./Planet";
import Sun from "./Sun";
import { useStore } from "@/store/useStore";

export default function Scene() {
    const focusedPlanet = useStore(state => state.focusedPlanet);

    return (
        <Canvas
            className="w-full h-full bg-black"
            dpr={[1, 2]} // Limit pixel ratio for performance
            camera={{ position: [0, 40, 90], fov: 45 }}
            gl={{
                powerPreference: "high-performance",
                antialias: true,
            }}
        >
            <OrbitControls
                enablePan={true}
                minDistance={20}
                maxDistance={300}
                autoRotate={!focusedPlanet} // Stop rotation when focused
                autoRotateSpeed={0.5}
            />

            <ambientLight intensity={0.1} color="#4444ff" /> {/* Blue-ish ambient light for space feel */}

            <Suspense fallback={null}>
                <StarField />
                <Sun />
                {planets.map((planet) => (
                    <Planet key={planet.name} data={planet} />
                ))}
            </Suspense>
        </Canvas>
    );
}
