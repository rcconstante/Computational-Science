// Lotka-Volterra model parameters and simulation

export interface LotkaVolterraParams {
  alpha: number; // Prey growth rate
  beta: number; // Predation rate
  delta: number; // Predator growth rate
  gamma: number; // Predator death rate
}

export interface PopulationData {
  time: number;
  prey: number;
  predator: number;
}

// Default parameters for a stable oscillating system
export const defaultParams: LotkaVolterraParams = {
  alpha: 1.1, // Prey birth rate
  beta: 0.4, // Predation rate
  delta: 0.1, // Predator reproduction rate
  gamma: 0.4, // Predator death rate
};

// Initial populations
const INITIAL_PREY = 40;
const INITIAL_PREDATOR = 9;

// Simulate using Euler's method
export function simulateLotkaVolterra(
  params: LotkaVolterraParams,
  duration: number = 50,
  dt: number = 0.1
): PopulationData[] {
  const { alpha, beta, delta, gamma } = params;
  const data: PopulationData[] = [];

  let prey = INITIAL_PREY;
  let predator = INITIAL_PREDATOR;

  for (let t = 0; t <= duration; t += dt) {
    data.push({
      time: Math.round(t * 10) / 10,
      prey: Math.max(0, Math.round(prey * 100) / 100),
      predator: Math.max(0, Math.round(predator * 100) / 100),
    });

    // Lotka-Volterra equations
    const dPrey = alpha * prey - beta * prey * predator;
    const dPredator = delta * prey * predator - gamma * predator;

    prey += dPrey * dt;
    predator += dPredator * dt;

    // Prevent negative populations
    prey = Math.max(0.1, prey);
    predator = Math.max(0.1, predator);
  }

  // Sample every 5th point to reduce data density
  return data.filter((_, i) => i % 5 === 0);
}

// Get parameter descriptions - Updated for Killifish-Mosquitofish ecosystem
export const parameterDescriptions = {
  alpha: {
    name: "Killifish Growth Rate (α)",
    description: "How fast Killifish (Heterandria formosa) reproduce",
    min: 0.1,
    max: 2.0,
    step: 0.1,
    icon: "🐟",
  },
  beta: {
    name: "Predation Rate (β)",
    description: "How effectively Mosquitofish catch Killifish",
    min: 0.1,
    max: 1.0,
    step: 0.05,
    icon: "🎯",
  },
  delta: {
    name: "Mosquitofish Growth (δ)",
    description: "Mosquitofish reproduction from eating prey",
    min: 0.01,
    max: 0.5,
    step: 0.01,
    icon: "🐠",
  },
  gamma: {
    name: "Mosquitofish Death (γ)",
    description: "Natural Mosquitofish mortality rate",
    min: 0.1,
    max: 1.0,
    step: 0.05,
    icon: "💀",
  },
};
