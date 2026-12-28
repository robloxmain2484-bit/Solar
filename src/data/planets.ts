export interface PlanetData {
  name: string;
  color: string;
  gradient: [string, string];
  diameter: number;
  distanceFromSun: number;
  orbitalPeriod: number;
  moons: number;
  type: string;
  radius: number;
  orbitRadius: number;
  speed: number;
  fact: string;
  currentX?: number;
  currentY?: number;
  currentRadius?: number;
}

export const planets: PlanetData[] = [
  {
    name: 'Mercury',
    color: '#b5b5b5',
    gradient: ['#c4c4c4', '#8a8a8a'],
    diameter: 4879,
    distanceFromSun: 57.9,
    orbitalPeriod: 88,
    moons: 0,
    type: 'Terrestrial Planet',
    radius: 4,
    orbitRadius: 60,
    speed: 4.15,
    fact: 'Mercury is the smallest planet and has no atmosphere to retain heat. Temperatures range from -180°C to 430°C!'
  },
  {
    name: 'Venus',
    color: '#e8c56d',
    gradient: ['#f0d88a', '#c4943a'],
    diameter: 12104,
    distanceFromSun: 108.2,
    orbitalPeriod: 225,
    moons: 0,
    type: 'Terrestrial Planet',
    radius: 7,
    orbitRadius: 95,
    speed: 1.62,
    fact: 'Venus rotates backwards compared to most planets, and a day on Venus is longer than its year!'
  },
  {
    name: 'Earth',
    color: '#4da6ff',
    gradient: ['#5bb5ff', '#2d7bc9'],
    diameter: 12756,
    distanceFromSun: 149.6,
    orbitalPeriod: 365.25,
    moons: 1,
    type: 'Terrestrial Planet',
    radius: 8,
    orbitRadius: 130,
    speed: 1.0,
    fact: 'Earth is the only known planet with liquid water on its surface and the only one known to harbor life.'
  },
  {
    name: 'Mars',
    color: '#e07040',
    gradient: ['#e88860', '#b84820'],
    diameter: 6792,
    distanceFromSun: 227.9,
    orbitalPeriod: 687,
    moons: 2,
    type: 'Terrestrial Planet',
    radius: 5.5,
    orbitRadius: 170,
    speed: 0.53,
    fact: 'Mars has the tallest volcano in the solar system — Olympus Mons, standing 21.9 km high, nearly 3× Everest!'
  },
  {
    name: 'Jupiter',
    color: '#d4a574',
    gradient: ['#e0b888', '#b88050'],
    diameter: 142984,
    distanceFromSun: 778.6,
    orbitalPeriod: 4331,
    moons: 95,
    type: 'Gas Giant',
    radius: 20,
    orbitRadius: 230,
    speed: 0.084,
    fact: "Jupiter's Great Red Spot is a storm larger than Earth that has been raging for at least 350 years!"
  },
  {
    name: 'Saturn',
    color: '#e8d088',
    gradient: ['#f0e0a0', '#c4a050'],
    diameter: 120536,
    distanceFromSun: 1433.5,
    orbitalPeriod: 10747,
    moons: 146,
    type: 'Gas Giant',
    radius: 17,
    orbitRadius: 300,
    speed: 0.034,
    fact: 'Saturn is so light it would float in water if you could find a bathtub big enough! Its density is less than water.'
  },
  {
    name: 'Uranus',
    color: '#7ec8c8',
    gradient: ['#90dede', '#5aa0a0'],
    diameter: 51118,
    distanceFromSun: 2872.5,
    orbitalPeriod: 30589,
    moons: 28,
    type: 'Ice Giant',
    radius: 12,
    orbitRadius: 365,
    speed: 0.012,
    fact: 'Uranus rotates on its side with an axial tilt of 98°, likely caused by a collision with an Earth-sized object!'
  },
  {
    name: 'Neptune',
    color: '#4466cc',
    gradient: ['#5577dd', '#3355aa'],
    diameter: 49528,
    distanceFromSun: 4495.1,
    orbitalPeriod: 59800,
    moons: 16,
    type: 'Ice Giant',
    radius: 11,
    orbitRadius: 420,
    speed: 0.006,
    fact: 'Neptune has the strongest winds in the solar system, reaching speeds of 2,100 km/h — about 7× the speed of sound!'
  }
];
