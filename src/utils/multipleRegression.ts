import { calculateAdjustedR2, calculateErrorMetrics } from './metrics';

export interface HousePriceRow {
  id: string;
  area: number;
  bedrooms: number;
  distance: number;
  price: number;
}

export const DEFAULT_HOUSE_DATASET: HousePriceRow[] = [
  { id: 'h-1', area: 900, bedrooms: 2, distance: 8, price: 35 },
  { id: 'h-2', area: 1200, bedrooms: 3, distance: 5, price: 48 },
  { id: 'h-3', area: 1500, bedrooms: 3, distance: 4, price: 60 },
  { id: 'h-4', area: 1800, bedrooms: 4, distance: 3, price: 75 },
  { id: 'h-5', area: 1100, bedrooms: 2, distance: 6, price: 43 },
  { id: 'h-6', area: 1650, bedrooms: 3, distance: 2, price: 69 },
  { id: 'h-7', area: 2000, bedrooms: 4, distance: 5, price: 80 },
  { id: 'h-8', area: 1350, bedrooms: 3, distance: 7, price: 51 },
];

export interface MultipleRegressionResult {
  isValid: boolean;
  isRankDeficient: boolean;
  errorMessage?: string;
  n: number;
  p: number;
  intercept: number;
  coefficients: number[];
  predictions: number[];
  residuals: number[];
  sse: number;
  mse: number;
  mae: number;
  rmse: number;
  r2: number;
  adjustedR2: number | null;
}

/**
 * Solves min ||X * beta - y||_2 using Householder QR decomposition
 * with column scaling for numerical stability (avoids forming X^T X or its inverse).
 */
export function solveMultipleLinearRegression(
  featureRows: number[][],
  targets: number[],
): MultipleRegressionResult {
  const n = featureRows.length;
  const p = n > 0 ? featureRows[0].length : 0;
  const cols = p + 1; // intercept + p features

  const emptyFailure = (
    errorMessage: string,
    isRankDeficient = false,
  ): MultipleRegressionResult => ({
    isValid: false,
    isRankDeficient,
    errorMessage,
    n,
    p,
    intercept: 0,
    coefficients: Array(p).fill(0),
    predictions: [],
    residuals: [],
    sse: 0,
    mse: 0,
    mae: 0,
    rmse: 0,
    r2: 0,
    adjustedR2: null,
  });

  if (n === 0 || targets.length !== n) {
    return emptyFailure('Dataset is empty or mismatched.');
  }

  for (let i = 0; i < n; i++) {
    if (!Number.isFinite(targets[i])) {
      return emptyFailure('All target values must be valid finite numbers.');
    }
    if (featureRows[i].length !== p) {
      return emptyFailure('All rows must have the same number of features.');
    }
    for (let j = 0; j < p; j++) {
      if (!Number.isFinite(featureRows[i][j])) {
        return emptyFailure('All feature values must be valid finite numbers.');
      }
    }
  }

  if (n < cols) {
    return emptyFailure(
      `Insufficient observations: at least ${cols} rows are needed to estimate the intercept and ${p} feature coefficients (currently ${n}).`,
      true,
    );
  }

  // Build design matrix A (n x cols) and copy of target vector b (n)
  const A: number[][] = Array.from({ length: n }, (_, i) => [
    1,
    ...featureRows[i],
  ]);
  const b: number[] = [...targets];

  // Column scaling improves conditioning when features have widely different magnitudes (e.g. area ~1500 vs bedrooms ~3)
  const colNorms: number[] = Array(cols).fill(0);
  for (let j = 0; j < cols; j++) {
    let sumSq = 0;
    for (let i = 0; i < n; i++) {
      sumSq += A[i][j] * A[i][j];
    }
    const norm = Math.sqrt(sumSq);
    if (norm < 1e-12) {
      return emptyFailure(
        'One of the feature columns is all zeros, so coefficients cannot be uniquely estimated.',
        true,
      );
    }
    colNorms[j] = norm;
    for (let i = 0; i < n; i++) {
      A[i][j] /= norm;
    }
  }

  // Householder QR decomposition in-place on scaled A and b
  for (let k = 0; k < cols; k++) {
    let normXSq = 0;
    for (let i = k; i < n; i++) {
      normXSq += A[i][k] * A[i][k];
    }
    const normX = Math.sqrt(normXSq);
    if (normX < 1e-10) {
      return emptyFailure(
        'Perfect multicollinearity or insufficient independent variation detected: the dataset does not contain enough independent information to uniquely estimate all coefficients.',
        true,
      );
    }

    const alpha = A[k][k] >= 0 ? -normX : normX;
    const v0 = A[k][k] - alpha;
    const v: number[] = Array(n - k).fill(0);
    v[0] = v0;
    let vSq = v0 * v0;
    for (let i = k + 1; i < n; i++) {
      v[i - k] = A[i][k];
      vSq += v[i - k] * v[i - k];
    }

    if (vSq < 1e-24) {
      continue;
    }

    // Apply Householder reflection to remaining columns k..cols-1
    for (let j = k; j < cols; j++) {
      let dot = 0;
      for (let i = k; i < n; i++) {
        dot += v[i - k] * A[i][j];
      }
      const scale = (2 * dot) / vSq;
      for (let i = k; i < n; i++) {
        A[i][j] -= scale * v[i - k];
      }
    }

    // Apply Householder reflection to b
    let dotB = 0;
    for (let i = k; i < n; i++) {
      dotB += v[i - k] * b[i];
    }
    const scaleB = (2 * dotB) / vSq;
    for (let i = k; i < n; i++) {
      b[i] -= scaleB * v[i - k];
    }
  }

  // Check diagonal of R for rank deficiency after QR
  for (let k = 0; k < cols; k++) {
    if (Math.abs(A[k][k]) < 1e-8) {
      return emptyFailure(
        'Perfect multicollinearity or rank deficiency detected among the input features. Try adding varied observations or avoiding exact linear combinations between features.',
        true,
      );
    }
  }

  // Back-substitution on R * betaScaled = Q^T * b
  const betaScaled: number[] = Array(cols).fill(0);
  for (let i = cols - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < cols; j++) {
      sum -= A[i][j] * betaScaled[j];
    }
    betaScaled[i] = sum / A[i][i];
  }

  const beta = betaScaled.map((val, j) => val / colNorms[j]);
  const intercept = beta[0];
  const coefficients = beta.slice(1);

  if (beta.some((v) => !Number.isFinite(v))) {
    return emptyFailure(
      'Numerical instability prevented estimating finite coefficients for this dataset.',
      true,
    );
  }

  const predictions = featureRows.map((row) =>
    row.reduce((acc, val, idx) => acc + coefficients[idx] * val, intercept),
  );
  const metrics = calculateErrorMetrics(targets, predictions);
  const adjustedR2 = calculateAdjustedR2(metrics.r2, n, p);

  return {
    isValid: true,
    isRankDeficient: false,
    n,
    p,
    intercept,
    coefficients,
    predictions,
    residuals: metrics.residuals,
    sse: metrics.sse,
    mse: metrics.mse,
    mae: metrics.mae,
    rmse: metrics.rmse,
    r2: metrics.r2,
    adjustedR2,
  };
}
