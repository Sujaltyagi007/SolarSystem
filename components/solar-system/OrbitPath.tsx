import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface OrbitPathProps {
  radius: number;
  color?: string;
  opacity?: number;
}

const OrbitPath = ({ radius, color = '#ffffff', opacity = 0.15 }: OrbitPathProps) => {
  // Guard against invalid radius
  if (!radius || isNaN(radius) || radius <= 0) return null;

  const lineRef = useRef<THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>>(null);

  // Generate geometry for the circular path
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const segments = 128;
    const positions = new Float32Array((segments + 1) * 3);
    
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      positions[i * 3] = x;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = z;
    }
    
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [radius]);

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: opacity,
    });
  }, [color, opacity]);

  return (
    <primitive object={new THREE.Line(geometry, material)} ref={lineRef} />
  );
};

export default OrbitPath;
