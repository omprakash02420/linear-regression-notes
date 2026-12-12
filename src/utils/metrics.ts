export interface ErrorMetricsResult {
  n: number;
  meanActual: number;
  sse: number;
  mse: number;
  mae: number;
  rmse: number;
  ssTot: number;
  r2: number;
  residuals: number[];
  squaredResiduals: number[];
  absoluteResiduals: number[];
}

export function calculateResidual(actual: number, predicted: number): number {
  return actual - predicted;
}

export function calculateErrorMetrics(
  actuals: number[],
  predicted: number[],
): ErrorMetricsResult {
  const n = Math.min(actuals.length, predicted.length);
  if (n === 0) {
    return {
      n: 0,
      meanActual: 0,
      sse: 0,
      mse: 0,
      mae: 0,
      rmse: 0,
      ssTot: 0,
      r2: 0,
      residuals: [],
      squaredResiduals: [],
      absoluteResiduals: [],
    };
  }

  const residuals: number[] = [];
  const squaredResiduals: number[] = [];
  const absoluteResiduals: number[] = [];

  let sumActual = 0;
  let sse = 0;
  let sumAbs = 0;

  for (let i = 0; i < n; i++) {
    const y = actuals[i];
    const yHat = predicted[i];
    const e = y - yHat;
    const sq = e * e;
    const abs = Math.abs(e);

    residuals.push(e);
    squaredResiduals.push(sq);
    absoluteResiduals.push(abs);

    sumActual += y;
    sse += sq;
    sumAbs += abs;
  }

  const meanActual = sumActual / n;
  let ssTot = 0;
  for (let i = 0; i < n; i++) {
    const diff = actuals[i] - meanActual;
    ssTot += diff * diff;
  }

  const mse = sse / n;
  const mae = sumAbs / n;
  const rmse = Math.sqrt(mse);
  const r2 = ssTot === 0 ? (sse === 0 ? 1 : 0) : 1 - sse / ssTot;

  return {
    n,
    meanActual,
    sse,
    mse,
    mae,
    rmse,
    ssTot,
    r2,
    residuals,
    squaredResiduals,
    absoluteResiduals,
  };
}

export function calculateAdjustedR2(
  r2: number,
  n: number,
  numPredictors: number,
): number | null {
  const denom = n - numPredictors - 1;
  if (denom <= 0) {
    return null;
  }
  return 1 - ((1 - r2) * (n - 1)) / denom;
}

export function formatNumber(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) {
    return 'Undefined';
  }
  const fixed = value.toFixed(decimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}
