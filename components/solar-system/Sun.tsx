/**
 * Sun Component
 * 
 * The center of our solar system featuring:
 * - Emissive material for self-illumination (the Sun is a light source)
 * - Point light to illuminate surrounding planets
 * - Subtle rotation animation
 * - Glowing effect using additive blending
 * 
 * We use MeshBasicMaterial instead of MeshStandardMaterial because:
 * - The Sun emits its own light, so it shouldn't be affected by scene lighting
 * - Better performance as no lighting calculations needed
 * - Natural bright appearance
 */

import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, Mesh, AdditiveBlending } from 'three';
import { sunData } from '@/data/planetsData';

interface SunProps {
  isPaused: boolean;
  speedMultiplier: number;
}

const Sun = ({ isPaused, speedMultiplier }: SunProps) => {
  const sunRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);
  const texture = useLoader(TextureLoader, sunData.textureUrl);

  useFrame((_, delta) => {
    if (isPaused) return;
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * sunData.rotationSpeed * speedMultiplier;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y -= delta * 0.001 * speedMultiplier;
    }
  });

  return (
    <group>
      <mesh ref={sunRef} scale={sunData.size}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          map={texture}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={glowRef} scale={sunData.size * 1.2}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.15}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh scale={sunData.size * 1.05}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#FFAA33"
          transparent
          opacity={0.3}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        color="#FFF5E6"
        intensity={2}
        distance={100}
        decay={0.5}
      />

      {/* Ambient light for subtle overall illumination */}
      <ambientLight intensity={0.1} />
    </group>
  );
};

export default Sun;
