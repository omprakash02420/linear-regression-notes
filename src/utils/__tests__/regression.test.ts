import { describe, expect, it } from 'vitest';
import {
  calculateSimpleLinearRegression,
  DEFAULT_STUDY_MARKS_DATASET,
} from '../linearRegression';
import { calculateErrorMetrics, calculateAdjustedR2 } from '../metrics';
import {
  evaluateGradientDescentState,
  GD_SAMPLE_DATASET,
  stepGradientDescent,
} from '../gradientDescent';
import {
  DEFAULT_HOUSE_DATASET,
  solveMultipleLinearRegression,
} from '../multipleRegression';
import { buildSearchIndex, searchDocuments } from '../search';
import { MODULE_1_TOPICS, MODULE1_MCQS } from '../../content/module1';

describe('Simple Linear Regression OLS', () => {
  it('reproduces Section 3.11 worked numerical example exactly', () => {
    const res = calculateSimpleLinearRegression([
      { id: '1', x: 1, y: 2 },
      { id: '2', x: 2, y: 3 },
      { id: '3', x: 3, y: 5 },
    ]);
    expect(res.isValid).toBe(true);
    expect(res.meanX).toBeCloseTo(2, 6);
    expect(res.meanY).toBeCloseTo(10 / 3, 6);
    expect(res.slope).toBeCloseTo(1.5, 6);
    expect(res.intercept).toBeCloseTo(1 / 3, 6);
  });

  it('computes valid metrics on the default Study Hours & Marks dataset', () => {
    const res = calculateSimpleLinearRegression(DEFAULT_STUDY_MARKS_DATASET);
    expect(res.isValid).toBe(true);
    expect(res.n).toBe(10);
    expect(res.slope).toBeGreaterThan(6);
    expect(res.r2).toBeGreaterThan(0.98);
    expect(res.rmse).toBeCloseTo(Math.sqrt(res.mse), 6);
  });

  it('handles constant X values gracefully without NaN', () => {
    const res = calculateSimpleLinearRegression([
      { id: '1', x: 3, y: 10 },
      { id: '2', x: 3, y: 20 },
    ]);
    expect(res.isValid).toBe(false);
    expect(res.errorMessage).toBeTruthy();
  });
});

describe('Error Metrics', () => {
  it('reproduces Section 7.1-7.3 MAE, MSE, RMSE example', () => {
    const metrics = calculateErrorMetrics([50, 60, 70], [48, 62, 69]);
    expect(metrics.sse).toBeCloseTo(9, 6);
    expect(metrics.mse).toBeCloseTo(3, 6);
    expect(metrics.mae).toBeCloseTo(5 / 3, 6);
    expect(metrics.rmse).toBeCloseTo(Math.sqrt(3), 6);
  });

  it('returns null for Adjusted R2 when degrees of freedom <= 0', () => {
    expect(calculateAdjustedR2(0.9, 3, 2)).toBeNull();
    expect(calculateAdjustedR2(0.8, 10, 2)).toBeCloseTo(
      1 - (0.2 * 9) / 7,
      6,
    );
  });
});

describe('Gradient Descent', () => {
  it('decreases MSE with suitable learning rate and converges toward OLS', () => {
    let state = evaluateGradientDescentState(GD_SAMPLE_DATASET, 0, 0, 0);
    const initialMse = state.mse;
    for (let i = 0; i < 300; i++) {
      state = stepGradientDescent(GD_SAMPLE_DATASET, state, 0.03);
    }
    expect(state.diverged).toBe(false);
    expect(state.mse).toBeLessThan(initialMse);
    expect(state.mse).toBeLessThan(5);
  });
});

describe('Multiple Linear Regression QR Solver', () => {
  it('fits default house-price dataset cleanly', () => {
    const X = DEFAULT_HOUSE_DATASET.map((r) => [r.area, r.bedrooms, r.distance]);
    const y = DEFAULT_HOUSE_DATASET.map((r) => r.price);
    const res = solveMultipleLinearRegression(X, y);
    expect(res.isValid).toBe(true);
    expect(res.isRankDeficient).toBe(false);
    expect(res.r2).toBeGreaterThan(0.95);
    expect(res.coefficients.length).toBe(3);
  });

  it('detects rank deficiency / collinear features gracefully', () => {
    const X = [
      [1000, 2000, 1],
      [1500, 3000, 2],
      [2000, 4000, 3],
      [2500, 5000, 4],
      [3000, 6000, 5],
    ];
    const y = [40, 60, 80, 100, 120];
    const res = solveMultipleLinearRegression(X, y);
    expect(res.isValid).toBe(false);
    expect(res.isRankDeficient).toBe(true);
  });
});

describe('Universal Search', () => {
  it('finds MSE across multiple sections', () => {
    const docs = buildSearchIndex(MODULE_1_TOPICS, MODULE1_MCQS);
    const results = searchDocuments(docs, 'MSE', 10);
    expect(results.length).toBeGreaterThan(2);
    expect(results.some((r) => r.topicId === 'cost-function')).toBe(true);
    expect(results.some((r) => r.topicId === 'evaluation')).toBe(true);
  });
});
