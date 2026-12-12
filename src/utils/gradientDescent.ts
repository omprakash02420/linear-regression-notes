export interface GDPoint {
  x: number;
  y: number;
}

export interface GDState {
  iteration: number;
  intercept: number;
  slope: number;
  mse: number;
  gradientIntercept: number;
  gradientSlope: number;
  diverged: boolean;
}

export const GD_SAMPLE_DATASET: GDPoint[] = [
  { x: 1, y: 35 },
  { x: 2, y: 40 },
  { x: 3, y: 50 },
  { x: 4, y: 55 },
  { x: 5, y: 65 },
  { x: 6, y: 70 },
];

export interface GDPreset {
  id: 'small' | 'suitable' | 'large';
  label: string;
  learningRate: number;
  iterations: number;
  initialIntercept: number;
  initialSlope: number;
  description: string;
}

export const GD_PRESETS: GDPreset[] = [
  {
    id: 'small',
    label: 'Very Small α (0.001)',
    learningRate: 0.001,
    iterations: 150,
    initialIntercept: 0,
    initialSlope: 0,
    description:
      'Parameters update very slowly; after 150 iterations the line is still far from the minimum.',
  },
  {
    id: 'suitable',
    label: 'Suitable α (0.03)',
    learningRate: 0.03,
    iterations: 150,
    initialIntercept: 0,
    initialSlope: 0,
    description:
      'Cost decreases steadily and converges cleanly toward the OLS best-fit line (β₀ ≈ 27.67, β₁ ≈ 7.14).',
  },
  {
    id: 'large',
    label: 'Excessively Large α (0.072)',
    learningRate: 0.072,
    iterations: 40,
    initialIntercept: 0,
    initialSlope: 0,
    description:
      'Step size overshoots the valley; MSE oscillates and diverges rapidly.',
  },
];

export function evaluateGradientDescentState(
  points: GDPoint[],
  intercept: number,
  slope: number,
  iteration = 0,
): GDState {
  const n = points.length;
  if (n === 0) {
    return {
      iteration,
      intercept,
      slope,
      mse: 0,
      gradientIntercept: 0,
      gradientSlope: 0,
      diverged: false,
    };
  }

  let sse = 0;
  let sumError = 0;
  let sumWeightedError = 0;

  for (const pt of points) {
    const yHat = intercept + slope * pt.x;
    const error = pt.y - yHat;
    sse += error * error;
    sumError += error;
    sumWeightedError += pt.x * error;
  }

  const mse = sse / n;
  const gradientIntercept = (-2 / n) * sumError;
  const gradientSlope = (-2 / n) * sumWeightedError;

  const diverged =
    !Number.isFinite(mse) ||
    !Number.isFinite(intercept) ||
    !Number.isFinite(slope) ||
    mse > 1e12;

  return {
    iteration,
    intercept,
    slope,
    mse,
    gradientIntercept,
    gradientSlope,
    diverged,
  };
}

export function stepGradientDescent(
  points: GDPoint[],
  current: GDState,
  learningRate: number,
): GDState {
  if (current.diverged) {
    return current;
  }

  const nextIntercept =
    current.intercept - learningRate * current.gradientIntercept;
  const nextSlope = current.slope - learningRate * current.gradientSlope;

  return evaluateGradientDescentState(
    points,
    nextIntercept,
    nextSlope,
    current.iteration + 1,
  );
}
