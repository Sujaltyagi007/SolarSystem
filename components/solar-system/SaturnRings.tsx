/**
 * Saturn Rings Component
 * 
 * Creates Saturn's iconic ring system using:
 * - RingGeometry for the circular disk shape
 * - Alpha texture for transparency (gaps in rings)
 * - Double-sided rendering so rings are visible from all angles
 * 
 * The ring texture from Solar System Scope includes alpha channel
 * for the gaps between ring sections.
 */

import { useLoader } from '@react-three/fiber';
import { TextureLoader, DoubleSide } from 'three';

interface SaturnRingsProps {
  textureUrl: string;
  innerRadius?: number;
  outerRadius?: number;
}

const SaturnRings = ({ 
  textureUrl, 
  innerRadius = 1.2, 
  outerRadius = 2.2 
}: SaturnRingsProps) => {
  // Load ring texture with alpha channel for transparency
  const ringTexture = useLoader(TextureLoader, textureUrl);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      {/* 
        RingGeometry parameters:
        - innerRadius: where ring starts (gap for planet)
        - outerRadius: where ring ends
        - thetaSegments: smoothness of the circle (64 for good quality)
      */}
      <ringGeometry args={[innerRadius, outerRadius, 64]} />
      <meshBasicMaterial
        map={ringTexture}
        transparent
        opacity={0.9}
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};

export default SaturnRings;
