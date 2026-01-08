/**
 * Planet Component
 * 
 * Renders a single planet with:
 * - Realistic texture mapping from Solar System Scope
 * - Orbital motion around the sun using trigonometric calculations
 * - Axial rotation with realistic tilt
 * - Optional cloud layer (for Earth)
 * - Hover/click interactions for info display
 * 
 * Performance optimizations:
 * - 64x64 sphere segments (balance between quality and performance)
 * - Shared geometry instances where possible
 * - Efficient texture loading with caching
 */

import { useRef, useMemo, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, Mesh, Group, DoubleSide } from 'three';
import { Html } from '@react-three/drei';
import { PlanetData } from '@/data/planetsData';

interface PlanetProps {
  data: PlanetData;
  isPaused: boolean;
  speedMultiplier: number;
  onHover: (planet: PlanetData | null) => void;
  onClick: (planet: PlanetData) => void;
  isSelected: boolean;
}

const Planet = ({ 
  data, 
  isPaused, 
  speedMultiplier, 
  onHover, 
  onClick,
  isSelected 
}: PlanetProps) => {
  const groupRef = useRef<Group>(null);
  const planetRef = useRef<Mesh>(null);
  const cloudsRef = useRef<Mesh>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Load planet texture
  const texture = useLoader(TextureLoader, data.textureUrl);
  
  // Load cloud texture for Earth (if exists)
  const cloudTexture = data.cloudTextureUrl 
    ? useLoader(TextureLoader, data.cloudTextureUrl) 
    : null;

  // Current orbital angle (tracked for animation)
  const orbitAngle = useRef(Math.random() * Math.PI * 2);

  /**
   * Animation loop using delta time for frame-rate independence
   * 
   * Orbital motion: x = radius * cos(angle), z = radius * sin(angle)
   * This creates circular orbits around the Y axis (up)
   */
  useFrame((_, delta) => {
    if (isPaused) return;

    const group = groupRef.current;
    const planet = planetRef.current;
    const clouds = cloudsRef.current;

    if (group) {
      // Update orbital position using trigonometric functions
      // Speed is scaled by the planet's orbital speed and user multiplier
      orbitAngle.current += delta * data.orbitSpeed * speedMultiplier * 0.1;
      
      group.position.x = Math.cos(orbitAngle.current) * data.orbitRadius;
      group.position.z = Math.sin(orbitAngle.current) * data.orbitRadius;
    }

    if (planet) {
      // Planet rotation on its axis
      planet.rotation.y += delta * data.rotationSpeed * speedMultiplier;
    }

    if (clouds) {
      // Cloud layer rotates slightly faster than the surface for realism
      clouds.rotation.y += delta * data.rotationSpeed * speedMultiplier * 1.2;
    }
  });

  // Scale up slightly when hovered for visual feedback
  const scale = useMemo(() => {
    const baseScale = data.size;
    return isHovered || isSelected ? baseScale * 1.15 : baseScale;
  }, [data.size, isHovered, isSelected]);

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setIsHovered(true);
    onHover(data);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setIsHovered(false);
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    onClick(data);
  };

  return (
    <group ref={groupRef}>
      {/* Planet mesh with texture */}
      <mesh
        ref={planetRef}
        scale={scale}
        rotation={[0, 0, (data.axialTilt * Math.PI) / 180]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* 64x64 segments for good quality without excessive polygons */}
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Cloud layer for Earth - semi-transparent overlay */}
      {cloudTexture && (
        <mesh
          ref={cloudsRef}
          scale={scale * 1.01}
          rotation={[0, 0, (data.axialTilt * Math.PI) / 180]}
        >
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            map={cloudTexture}
            transparent
            opacity={0.4}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Hover tooltip showing planet name */}
      {isHovered && (
        <Html
          position={[0, data.size + 0.8, 0]}
          center
          distanceFactor={15}
          style={{ pointerEvents: 'none' }}
        >
          <div className="planet-tooltip">
            {data.name}
          </div>
        </Html>
      )}

      {/* Subtle glow effect when selected */}
      {(isHovered || isSelected) && (
        <pointLight
          intensity={0.5}
          distance={5}
          color={data.color}
        />
      )}
    </group>
  );
};

export default Planet;
