/**
 * Planet Data Configuration
 * 
 * Contains all information about planets in our solar system including:
 * - Physical properties (size, orbital distance, rotation speed)
 * - Visual properties (texture URLs, colors)
 * - Informational content (facts, temperatures, moons)
 * 
 * Distances and sizes are scaled for visibility while maintaining
 * relative proportions.
 */

export interface PlanetData {
  name: string;
  description: string;
  diameter: string;
  distanceFromSun: string;
  orbitalPeriod: string;
  rotationPeriod: string;
  moons: number;
  avgTemperature: string;
  funFact: string;
  textureUrl: string;
  cloudTextureUrl?: string;
  ringTextureUrl?: string;
  // 3D scene properties (scaled for visibility)
  orbitRadius: number;
  size: number;
  orbitSpeed: number;
  rotationSpeed: number;
  axialTilt: number;
  color: string;
}

// Use local textures for reliable loading (no CORS issues)
export const TEXTURE_PATH = '/textures';

export const sunData = {
  name: 'Sun',
  description: 'The star at the center of our solar system',
  diameter: '1,392,700 km',
  temperature: '5,500°C (surface)',
  type: 'G-type main-sequence star',
  age: '4.6 billion years',
  funFact: 'The Sun contains 99.86% of the mass in the Solar System and could fit about 1.3 million Earths inside it.',
  textureUrl: `${TEXTURE_PATH}/2k_sun.jpg`,
  size: 4,
  rotationSpeed: 0.002,
  color: '#FDB813',
};

export const planetsData: PlanetData[] = [
  {
    name: 'Mercury',
    description: 'The smallest planet and closest to the Sun',
    diameter: '4,879 km',
    distanceFromSun: '57.9 million km',
    orbitalPeriod: '88 Earth days',
    rotationPeriod: '59 Earth days',
    moons: 0,
    avgTemperature: '167°C (day) / -183°C (night)',
    funFact: 'Despite being closest to the Sun, Mercury is not the hottest planet. Venus holds that title due to its thick atmosphere.',
    textureUrl: `${TEXTURE_PATH}/2k_mercury.jpg`,
    orbitRadius: 8,
    size: 0.38,
    orbitSpeed: 4.15,
    rotationSpeed: 0.005,
    axialTilt: 0.03,
    color: '#A0522D',
  },
  {
    name: 'Venus',
    description: 'Earth\'s "sister planet" with a toxic atmosphere',
    diameter: '12,104 km',
    distanceFromSun: '108.2 million km',
    orbitalPeriod: '225 Earth days',
    rotationPeriod: '243 Earth days (retrograde)',
    moons: 0,
    avgTemperature: '464°C',
    funFact: 'Venus rotates backwards compared to other planets, so the Sun rises in the west and sets in the east.',
    textureUrl: `${TEXTURE_PATH}/2k_venus_surface.jpg`,
    orbitRadius: 11,
    size: 0.95,
    orbitSpeed: 1.62,
    rotationSpeed: -0.002,
    axialTilt: 177.4,
    color: '#E6C229',
  },
  {
    name: 'Earth',
    description: 'Our home planet - the only known world with life',
    diameter: '12,742 km',
    distanceFromSun: '149.6 million km',
    orbitalPeriod: '365.25 days',
    rotationPeriod: '24 hours',
    moons: 1,
    avgTemperature: '15°C',
    funFact: 'Earth is the only planet not named after a god. Its name comes from Old English and Germanic words meaning "ground."',
    textureUrl: `${TEXTURE_PATH}/2k_earth_daymap.jpg`,
    cloudTextureUrl: `${TEXTURE_PATH}/2k_earth_clouds.jpg`,
    orbitRadius: 15,
    size: 1,
    orbitSpeed: 1,
    rotationSpeed: 0.02,
    axialTilt: 23.4,
    color: '#6B93D6',
  },
  {
    name: 'Mars',
    description: 'The Red Planet - a potential future home for humanity',
    diameter: '6,779 km',
    distanceFromSun: '227.9 million km',
    orbitalPeriod: '687 Earth days',
    rotationPeriod: '24.6 hours',
    moons: 2,
    avgTemperature: '-65°C',
    funFact: 'Mars has the largest volcano in the solar system - Olympus Mons - standing at 21.9 km tall, nearly 3x Mount Everest.',
    textureUrl: `${TEXTURE_PATH}/2k_mars.jpg`,
    orbitRadius: 20,
    size: 0.53,
    orbitSpeed: 0.53,
    rotationSpeed: 0.018,
    axialTilt: 25.2,
    color: '#C1440E',
  },
  {
    name: 'Jupiter',
    description: 'The largest planet with a Great Red Spot storm',
    diameter: '139,820 km',
    distanceFromSun: '778.5 million km',
    orbitalPeriod: '11.9 Earth years',
    rotationPeriod: '9.9 hours',
    moons: 95,
    avgTemperature: '-110°C',
    funFact: 'Jupiter\'s Great Red Spot is a storm that has been raging for at least 400 years and is larger than Earth.',
    textureUrl: `${TEXTURE_PATH}/2k_jupiter.jpg`,
    orbitRadius: 28,
    size: 2.2,
    orbitSpeed: 0.084,
    rotationSpeed: 0.04,
    axialTilt: 3.1,
    color: '#D8CA9D',
  },
  {
    name: 'Saturn',
    description: 'The ringed gas giant famous for its spectacular rings',
    diameter: '116,460 km',
    distanceFromSun: '1.4 billion km',
    orbitalPeriod: '29.4 Earth years',
    rotationPeriod: '10.7 hours',
    moons: 146,
    avgTemperature: '-140°C',
    funFact: 'Saturn\'s density is so low that if you could find a bathtub big enough, the planet would float in water!',
    textureUrl: `${TEXTURE_PATH}/2k_saturn.jpg`,
    ringTextureUrl: `${TEXTURE_PATH}/2k_saturn_ring_alpha.png`,
    orbitRadius: 38,
    size: 1.8,
    orbitSpeed: 0.034,
    rotationSpeed: 0.038,
    axialTilt: 26.7,
    color: '#F4D59E',
  },
  {
    name: 'Uranus',
    description: 'The ice giant that rotates on its side',
    diameter: '50,724 km',
    distanceFromSun: '2.9 billion km',
    orbitalPeriod: '84 Earth years',
    rotationPeriod: '17.2 hours (retrograde)',
    moons: 28,
    avgTemperature: '-195°C',
    funFact: 'Uranus rotates on its side with an axial tilt of 98°, possibly from a collision with an Earth-sized object long ago.',
    textureUrl: `${TEXTURE_PATH}/2k_uranus.jpg`,
    orbitRadius: 48,
    size: 1.3,
    orbitSpeed: 0.012,
    rotationSpeed: -0.03,
    axialTilt: 97.8,
    color: '#C9E4E7',
  },
  {
    name: 'Neptune',
    description: 'The windiest planet with supersonic storms',
    diameter: '49,244 km',
    distanceFromSun: '4.5 billion km',
    orbitalPeriod: '165 Earth years',
    rotationPeriod: '16 hours',
    moons: 16,
    avgTemperature: '-200°C',
    funFact: 'Neptune has the strongest winds in the solar system, reaching speeds of 2,100 km/h - faster than the speed of sound!',
    textureUrl: `${TEXTURE_PATH}/2k_neptune.jpg`,
    orbitRadius: 56,
    size: 1.2,
    orbitSpeed: 0.006,
    rotationSpeed: 0.032,
    axialTilt: 28.3,
    color: '#5B7FD3',
  },
];

export default planetsData;
