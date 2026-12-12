import { calculateErrorMetrics } from './metrics';

export interface DataPoint {
  id: string;
  x: number;
  y: number;
}

export interface ComputedPoint extends DataPoint {
  predicted: number;
  residual: number;
  squaredResidual: number;
}

export interface SimpleRegressionResult {
  isValid: boolean;
  errorMessage?: string;
  n: number;
  meanX: number;
  meanY: number;
  slope: number;
  intercept: number;
  minX: number;
  maxX: number;
  predictions: number[];
  residuals: number[];
  sse: number;
  mse: number;
  mae: number;
  rmse: number;
  r2: number;
  points: ComputedPoint[];
}

export const DEFAULT_STUDY_MARKS_DATASET: DataPoint[] = [
  { id: 'row-1', x: 1, y: 35 },
  { id: 'row-2', x: 2, y: 40 },
  { id: 'row-3', x: 3, y: 50 },
  { id: 'row-4', x: 4, y: 55 },
  { id: 'row-5', x: 5, y: 65 },
  { id: 'row-6', x: 6, y: 70 },
  { id: 'row-7', x: 7, y: 75 },
  { id: 'row-8', x: 8, y: 80 },
  { id: 'row-9', x: 9, y: 85 },
  { id: 'row-10', x: 10, y: 95 },
];

export const POSITIVE_SAMPLE_DATASET: DataPoint[] = [
  { id: 'pos-1', x: 1, y: 28 },
  { id: 'pos-2', x: 2, y: 35 },
  { id: 'pos-3', x: 3, y: 44 },
  { id: 'pos-4', x: 4, y: 52 },
  { id: 'pos-5', x: 5, y: 59 },
  { id: 'pos-6', x: 6, y: 68 },
  { id: 'pos-7', x: 7, y: 77 },
  { id: 'pos-8', x: 8, y: 84 },
];

export const NEGATIVE_SAMPLE_DATASET: DataPoint[] = [
  { id: 'neg-1', x: 1, y: 92 },
  { id: 'neg-2', x: 2, y: 84 },
  { id: 'neg-3', x: 3, y: 76 },
  { id: 'neg-4', x: 4, y: 69 },
  { id: 'neg-5', x: 5, y: 60 },
  { id: 'neg-6', x: 6, y: 53 },
  { id: 'neg-7', x: 7, y: 44 },
  { id: 'neg-8', x: 8, y: 36 },
];

export const NOISY_SAMPLE_DATASET: DataPoint[] = [
  { id: 'noi-1', x: 1, y: 30 },
  { id: 'noi-2', x: 2, y: 55 },
  { id: 'noi-3', x: 3, y: 38 },
  { id: 'noi-4', x: 4, y: 68 },
  { id: 'noi-5', x: 5, y: 52 },
  { id: 'noi-6', x: 6, y: 82 },
  { id: 'noi-7', x: 7, y: 61 },
  { id: 'noi-8', x: 8, y: 91 },
  { id: 'noi-9', x: 9, y: 74 },
  { id: 'noi-10', x: 10, y: 96 },
];

export function calculateSimpleLinearRegression(
  dataset: DataPoint[],
): SimpleRegressionResult {
  const n = dataset.length;
  if (n < 2) {
    return {
      isValid: false,
      errorMessage:
        'At least 2 valid observations are required to fit a straight line.',
      n,
      meanX: n === 1 ? dataset[0].x : 0,
      meanY: n === 1 ? dataset[0].y : 0,
      slope: 0,
      intercept: 0,
      minX: n === 1 ? dataset[0].x : 0,
      maxX: n === 1 ? dataset[0].x : 0,
      predictions: [],
      residuals: [],
      sse: 0,
      mse: 0,
      mae: 0,
      rmse: 0,
      r2: 0,
      points: [],
    };
  }

  for (const pt of dataset) {
    if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
      return {
        isValid: false,
        errorMessage: 'All input and target values must be valid finite numbers.',
        n,
        meanX: 0,
        meanY: 0,
        slope: 0,
        intercept: 0,
        minX: 0,
        maxX: 0,
        predictions: [],
        residuals: [],
        sse: 0,
        mse: 0,
        mae: 0,
        rmse: 0,
        r2: 0,
        points: [],
      };
    }
  }

  let sumX = 0;
  let sumY = 0;
  let minX = dataset[0].x;
  let maxX = dataset[0].x;

  for (const pt of dataset) {
    sumX += pt.x;
    sumY += pt.y;
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
  }

  const meanX = sumX / n;
  const meanY = sumY / n;

  let numerator = 0;
  let denominator = 0;

  for (const pt of dataset) {
    const dx = pt.x - meanX;
    const dy = pt.y - meanY;
    numerator += dx * dy;
    denominator += dx * dx;
  }

  if (Math.abs(denominator) < 1e-12) {
    return {
      isValid: false,
      errorMessage:
        'All X values are identical (denominator Σ(xᵢ − x̄)² is zero), so the slope cannot be uniquely defined.',
      n,
      meanX,
      meanY,
      slope: 0,
      intercept: 0,
      minX,
      maxX,
      predictions: [],
      residuals: [],
      sse: 0,
      mse: 0,
      mae: 0,
      rmse: 0,
      r2: 0,
      points: [],
    };
  }

  const slope = numerator / denominator;
  const intercept = meanY - slope * meanX;

  const actuals = dataset.map((pt) => pt.y);
  const predictions = dataset.map((pt) => intercept + slope * pt.x);
  const metrics = calculateErrorMetrics(actuals, predictions);

  const points: ComputedPoint[] = dataset.map((pt, idx) => ({
    ...pt,
    predicted: predictions[idx],
    residual: metrics.residuals[idx],
    squaredResidual: metrics.squaredResiduals[idx],
  }));

  return {
    isValid: true,
    n,
    meanX,
    meanY,
    slope,
    intercept,
    minX,
    maxX,
    predictions,
    residuals: metrics.residuals,
    sse: metrics.sse,
    mse: metrics.mse,
    mae: metrics.mae,
    rmse: metrics.rmse,
    r2: metrics.r2,
    points,
  };
}

export function predictSimpleLinear(
  intercept: number,
  slope: number,
  x: number,
): number {
  return intercept + slope * x;
}
