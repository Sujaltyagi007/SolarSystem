/**
 * Starfield Component
 * 
 * Creates an immersive space background using:
 * - Points geometry for efficient rendering of thousands of stars
 * - Random positioning within a large sphere
 * - Varying sizes for depth perception
 * 
 * Performance considerations:
 * - Uses BufferGeometry for optimal memory usage
 * - Points rendered with PointsMaterial (single draw call)
 * - Stars don't need individual updates - static background
 */

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface StarfieldProps {
  count?: number;
  radius?: number;
}

const Starfield = ({ count = 5000, radius = 100 }: StarfieldProps) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random star positions within a sphere
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // Spherical distribution for natural star field appearance
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = radius + (Math.random() * 20); // Slight depth variation
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    
    return positions;
  }, [count, radius]);

  // Very slow rotation for subtle movement
  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.002;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
};

export default Starfield;
