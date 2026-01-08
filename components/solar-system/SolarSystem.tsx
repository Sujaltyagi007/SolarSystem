/**
 * Solar System Scene Component
 * 
 * Main 3D scene containing all celestial bodies:
 * - Sun at center with point lighting
 * - 8 planets with realistic textures and orbital motion
 * - Saturn's rings as a special case
 * - Starfield background
 * - Orbital path indicators
 * 
 * Architecture decisions:
 * - Each planet is a separate component for modularity
 * - Shared state for pausing/speed control
 * - Raycasting handled by R3F's event system
 */

import { useRef } from 'react';
import { OrbitControls, Preload } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import Sun from './Sun';
import Planet from './Planet';
import SaturnRings from './SaturnRings';
import OrbitPath from './OrbitPath';
import Starfield from './Starfield';
import { planetsData, PlanetData } from '@/data/planetsData';

interface SolarSystemProps {
  isPaused: boolean;
  speedMultiplier: number;
  onPlanetHover: (planet: PlanetData | null) => void;
  onPlanetClick: (planet: PlanetData) => void;
  selectedPlanet: PlanetData | null;
}

const SolarSystem = ({
  isPaused,
  speedMultiplier,
  onPlanetHover,
  onPlanetClick,
  selectedPlanet,
}: SolarSystemProps) => {
  const { camera } = useThree();

  return (
    <>
      <Starfield count={6000} radius={120} />
      <Sun isPaused={isPaused} speedMultiplier={speedMultiplier} />
      {planetsData.map((planet) => (
        <OrbitPath
          key={`orbit-${planet.name}`}
          radius={planet.orbitRadius}
          color="#4488ff"
          opacity={0.08}
        />
      ))}

      {planetsData.map((planet) => (
        <group key={planet.name}>
          <Planet
            data={planet}
            isPaused={isPaused}
            speedMultiplier={speedMultiplier}
            onHover={onPlanetHover}
            onClick={onPlanetClick}
            isSelected={selectedPlanet?.name === planet.name}
          />
          
          {planet.ringTextureUrl && (
            <SaturnRingsWrapper
              planet={planet}
              isPaused={isPaused}
              speedMultiplier={speedMultiplier}
            />
          )}
        </group>
      ))}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        autoRotate={!isPaused}
        autoRotateSpeed={0.3}
        minDistance={10}
        maxDistance={100}
        maxPolarAngle={Math.PI * 0.9}
        minPolarAngle={Math.PI * 0.1}
      />

      {/* Preload all textures */}
      <Preload all />
    </>
  );
};

import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

interface SaturnRingsWrapperProps {
  planet: PlanetData;
  isPaused: boolean;
  speedMultiplier: number;
}

const SaturnRingsWrapper = ({ planet, isPaused, speedMultiplier }: SaturnRingsWrapperProps) => {
  const groupRef = useRef<Group>(null);
  const orbitAngle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    if (isPaused) return;

    if (groupRef.current) {
      orbitAngle.current += delta * planet.orbitSpeed * speedMultiplier * 0.1;
      groupRef.current.position.x = Math.cos(orbitAngle.current) * planet.orbitRadius;
      groupRef.current.position.z = Math.sin(orbitAngle.current) * planet.orbitRadius;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0, 0]}>
      <SaturnRings
        textureUrl={planet.ringTextureUrl!}
        innerRadius={planet.size * 1.3}
        outerRadius={planet.size * 2.5}
      />
    </group>
  );
};

export default SolarSystem;
