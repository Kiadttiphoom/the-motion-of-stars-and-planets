import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh } from "three";

export default function Sun() {
    const sunRef = useRef<Mesh>(null);
    const glowRef = useRef<Mesh>(null);

    useFrame((state: any, delta: number) => {
        if (sunRef.current) {
            sunRef.current.rotation.y += 0.05 * delta;
        }
        if (glowRef.current) {
            glowRef.current.rotation.z -= 0.02 * delta;
        }
    });

    return (
        <group>
            <mesh ref={sunRef}>
                <sphereGeometry args={[5, 64, 64]} />
                <meshBasicMaterial color="#ffdd00" />
                <pointLight intensity={2} distance={200} decay={1} color="#ffffff" />
            </mesh>

            {/* Inner Glow/Corona */}
            <mesh ref={glowRef} scale={[1.2, 1.2, 1.2]}>
                <sphereGeometry args={[5, 32, 32]} />
                <meshBasicMaterial color="#ffaa00" transparent opacity={0.3} depthWrite={false} />
            </mesh>

            {/* Outer Glow Halo */}
            <mesh scale={[1.6, 1.6, 1.6]}>
                <sphereGeometry args={[5, 32, 32]} />
                <meshBasicMaterial color="#ff5500" transparent opacity={0.1} depthWrite={false} />
            </mesh>
        </group>
    );
}
