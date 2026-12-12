import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid2 as Grid,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FormulaBlock } from '../components/FormulaBlock';
import {
  calculateSimpleLinearRegression,
  DataPoint,
  DEFAULT_STUDY_MARKS_DATASET,
  NEGATIVE_SAMPLE_DATASET,
  NOISY_SAMPLE_DATASET,
  POSITIVE_SAMPLE_DATASET,
  predictSimpleLinear,
} from '../utils/linearRegression';
import { formatNumber } from '../utils/metrics';

interface EditableRow {
  id: string;
  x: string;
  y: string;
}

type MetricKey = 'sse' | 'mse' | 'mae' | 'rmse' | 'r2';

interface MetricMeta {
  key: MetricKey;
  title: string;
  shortLabel: string;
  formula: string;
  explanation: string;
  interpret: (val: number, n: number) => string;
}

const METRIC_META: Record<MetricKey, MetricMeta> = {
  sse: {
    key: 'sse',
    title: 'Sum of Squared Errors (SSE)',
    shortLabel: 'SSE',
    formula: '\\text{SSE} = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2',
    explanation:
      'Total squared vertical distance between actual values and the regression line. Ordinary Least Squares minimizes SSE.',
    interpret: (val) =>
      `The total sum of squared residuals across all observations is ${formatNumber(val)}. Lower SSE means a closer fit on this dataset.`,
  },
  mse: {
    key: 'mse',
    title: 'Mean Squared Error (MSE)',
    shortLabel: 'MSE',
    formula: '\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2',
    explanation:
      'Average of the squared residuals. Penalizes larger errors more heavily and is differentiable for optimization.',
    interpret: (val) =>
      `On average, the squared prediction error is ${formatNumber(val)} squared units.`,
  },
  mae: {
    key: 'mae',
    title: 'Mean Absolute Error (MAE)',
    shortLabel: 'MAE',
    formula: '\\text{MAE} = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|',
    explanation:
      'Average absolute difference between actual and predicted values, measured in the same units as the target variable.',
    interpret: (val) =>
      `On average, predictions differ from actual values by ${formatNumber(val)} units.`,
  },
  rmse: {
    key: 'rmse',
    title: 'Root Mean Squared Error (RMSE)',
    shortLabel: 'RMSE',
    formula: '\\text{RMSE} = \\sqrt{\\text{MSE}}',
    explanation:
      'Square root of MSE, bringing the error metric back into the original unit of the target variable.',
    interpret: (val) =>
      `Typical prediction error magnitude (penalizing larger errors) is ${formatNumber(val)} target units.`,
  },
  r2: {
    key: 'r2',
    title: 'R-squared (R²)',
    shortLabel: 'R²',
    formula: 'R^2 = 1 - \\frac{SS_{\\text{res}}}{SS_{\\text{tot}}}',
    explanation:
      'Proportion of variance in the target variable explained by the linear regression model relative to predicting the mean.',
    interpret: (val) =>
      `The model explains ${(val * 100).toFixed(2)}% of the variation in the target variable on this dataset.`,
  },
};

function toEditableRows(pts: DataPoint[]): EditableRow[] {
  return pts.map((p) => ({
    id: p.id,
    x: String(p.x),
    y: String(p.y),
  }));
}

interface RegressionPlaygroundProps {
  onInteract?: () => void;
}

export const RegressionPlayground: React.FC<RegressionPlaygroundProps> = ({
  onInteract,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [rows, setRows] = useState<EditableRow[]>(() =>
    toEditableRows(DEFAULT_STUDY_MARKS_DATASET),
  );
  const [predictInput, setPredictInput] = useState<string>('7.5');
  const [selectedMetric, setSelectedMetric] = useState<MetricKey | null>(null);

  const handleLoadDataset = (pts: DataPoint[]) => {
    setRows(toEditableRows(pts));
    onInteract?.();
  };

  const handleEditCell = (id: string, field: 'x' | 'y', value: string) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
    onInteract?.();
  };

  const handleAddRow = () => {
    const lastX =
      rows.length > 0 && Number.isFinite(Number(rows[rows.length - 1].x))
        ? Number(rows[rows.length - 1].x) + 1
        : 1;
    setRows((prev) => [
      ...prev,
      { id: `row-${Date.now()}`, x: String(lastX), y: '50' },
    ]);
    onInteract?.();
  };

  const handleDeleteRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    onInteract?.();
  };

  const validation = useMemo(() => {
    if (rows.length === 0) {
      return { valid: false, points: [] as DataPoint[], message: 'Dataset is empty. Add rows or load a sample dataset.' };
    }
    const points: DataPoint[] = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const nx = Number(r.x);
      const ny = Number(r.y);
      if (
        r.x.trim() === '' ||
        r.y.trim() === '' ||
        !Number.isFinite(nx) ||
        !Number.isFinite(ny)
      ) {
        return {
          valid: false,
          points: [] as DataPoint[],
          message: `Row ${i + 1} has an invalid or empty number.`,
        };
      }
      points.push({ id: r.id, x: nx, y: ny });
    }
    return { valid: true, points, message: '' };
  }, [rows]);

  const regression = useMemo(() => {
    if (!validation.valid) {
      return calculateSimpleLinearRegression([]);
    }
    return calculateSimpleLinearRegression(validation.points);
  }, [validation]);

  const chartLineData = useMemo(() => {
    if (!regression.isValid) return [];
    const pad = Math.max((regression.maxX - regression.minX) * 0.08, 0.5);
    const startX = regression.minX - pad;
    const endX = regression.maxX + pad;
    return [
      {
        x: Number(startX.toFixed(4)),
        lineY: predictSimpleLinear(regression.intercept, regression.slope, startX),
      },
      {
        x: Number(endX.toFixed(4)),
        lineY: predictSimpleLinear(regression.intercept, regression.slope, endX),
      },
    ];
  }, [regression]);

  const predX = Number(predictInput);
  const predValid =
    predictInput.trim() !== '' &&
    Number.isFinite(predX) &&
    regression.isValid;
  const predY = predValid
    ? predictSimpleLinear(regression.intercept, regression.slope, predX)
    : null;
  const isExtrapolating =
    predValid && (predX < regression.minX || predX > regression.maxX);

  const metricValues: Record<MetricKey, number> = {
    sse: regression.sse,
    mse: regression.mse,
    mae: regression.mae,
    rmse: regression.rmse,
    r2: regression.r2,
  };

  const equationLatex = regression.isValid
    ? `\\hat{y} = ${formatNumber(regression.intercept, 4)} ${regression.slope >= 0 ? '+' : '-'} ${formatNumber(Math.abs(regression.slope), 4)}x`
    : '\\hat{y} = \\beta_0 + \\beta_1 x';

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        spacing={2}
        mb={2.5}
      >
        <Box>
          <Typography variant="h2" gutterBottom>
            Linear Regression Playground
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Edit observations directly in the browser to compute Ordinary Least
            Squares coefficients, visualize the best-fit line, inspect
            residuals, and evaluate all error metrics live.
          </Typography>
        </Box>
      </Stack>

      {/* Sample Dataset Bar */}
      <Paper variant="outlined" sx={{ p: 1.5, mb: 3 }}>
        <Stack direction="row" flexWrap="wrap" gap={1} alignItems="center">
          <Typography variant="caption" fontWeight={600} color="text.secondary" mr={0.5}>
            DATASETS:
          </Typography>
          <Button
            size="small"
            variant="outlined"
            startIcon={<RestartAltIcon />}
            onClick={() => handleLoadDataset(DEFAULT_STUDY_MARKS_DATASET)}
          >
            Reset to Default Dataset
          </Button>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleLoadDataset(POSITIVE_SAMPLE_DATASET)}
          >
            Load Positive Relationship
          </Button>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleLoadDataset(NEGATIVE_SAMPLE_DATASET)}
          >
            Load Negative Relationship
          </Button>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleLoadDataset(NOISY_SAMPLE_DATASET)}
          >
            Load Noisy Dataset
          </Button>
          <Button
            size="small"
            color="error"
            variant="text"
            startIcon={<ClearAllIcon />}
            onClick={() => handleLoadDataset([])}
          >
            Clear Dataset
          </Button>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        {/* Left: Editable Dataset Table */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1.5}
              >
                <Typography variant="h6" fontWeight={600}>
                  1. Editable Dataset
                </Typography>
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddRow}
                >
                  Add Row
                </Button>
              </Stack>

              {!validation.valid && (
                <Alert severity="warning" sx={{ mb: 1.5 }}>
                  {validation.message}
                </Alert>
              )}

              {validation.valid && !regression.isValid && (
                <Alert severity="error" sx={{ mb: 1.5 }}>
                  {regression.errorMessage}
                </Alert>
              )}

              <TableContainer sx={{ maxHeight: 420 }}>
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell>#</TableCell>
                      <TableCell>Study Hours (X)</TableCell>
                      <TableCell>Marks (Y)</TableCell>
                      <TableCell align="center">Delete</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row, index) => (
                      <TableRow key={row.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.x}
                            onChange={(e) =>
                              handleEditCell(row.id, 'x', e.target.value)
                            }
                            inputProps={{ step: 'any' }}
                            sx={{ width: 95 }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.y}
                            onChange={(e) =>
                              handleEditCell(row.id, 'y', e.target.value)
                            }
                            inputProps={{ step: 'any' }}
                            sx={{ width: 95 }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteRow(row.id)}
                            aria-label={`Delete row ${index + 1}`}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                    {rows.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          <Typography variant="body2" color="text.secondary" py={2}>
                            No observations. Click &ldquo;Add Row&rdquo; or load a
                            sample dataset.
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Right: Scatter Plot & Equation */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Stack spacing={2.5}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  2. Fitted Regression Model & Scatter Plot
                </Typography>

                {regression.isValid ? (
                  <>
                    <Grid container spacing={1.5} mb={1.5}>
                      <Grid size={{ xs: 6, sm: 2.4 }}>
                        <Paper variant="outlined" sx={{ p: 1.25, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Observations (n)
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {regression.n}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 2.4 }}>
                        <Paper variant="outlined" sx={{ p: 1.25, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Mean X (x̄)
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {formatNumber(regression.meanX, 3)}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 2.4 }}>
                        <Paper variant="outlined" sx={{ p: 1.25, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Mean Y (ȳ)
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {formatNumber(regression.meanY, 3)}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 2.4 }}>
                        <Paper variant="outlined" sx={{ p: 1.25, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Slope (β₁)
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={700} color="primary">
                            {formatNumber(regression.slope, 4)}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 2.4 }}>
                        <Paper variant="outlined" sx={{ p: 1.25, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary">
                            Intercept (β₀)
                          </Typography>
                          <Typography variant="subtitle1" fontWeight={700} color="secondary">
                            {formatNumber(regression.intercept, 4)}
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>

                    <FormulaBlock
                      latex={equationLatex}
                      label="Learned OLS Regression Equation"
                    />

                    <Box sx={{ width: '100%', height: 320, mt: 1 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                          margin={{ top: 16, right: 20, bottom: 20, left: 4 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={isDark ? '#2d333b' : '#e2e8f0'}
                          />
                          <XAxis
                            type="number"
                            dataKey="x"
                            name="Study Hours"
                            domain={['auto', 'auto']}
                            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                            label={{
                              value: 'Input Feature (X)',
                              position: 'insideBottom',
                              offset: -10,
                              fill: theme.palette.text.secondary,
                              fontSize: 12,
                            }}
                          />
                          <YAxis
                            type="number"
                            domain={['auto', 'auto']}
                            tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                            label={{
                              value: 'Target (Y)',
                              angle: -90,
                              position: 'insideLeft',
                              fill: theme.palette.text.secondary,
                              fontSize: 12,
                            }}
                          />
                          <Tooltip
                            content={({ active, payload }) => {
                              if (!active || !payload || payload.length === 0) {
                                return null;
                              }
                              const item = payload[0]?.payload as {
                                x?: number;
                                y?: number;
                                predicted?: number;
                                residual?: number;
                                lineY?: number;
                              };
                              if (item.y === undefined) return null;
                              return (
                                <Paper
                                  elevation={3}
                                  sx={{
                                    p: 1.25,
                                    border: `1px solid ${theme.palette.divider}`,
                                  }}
                                >
                                  <Typography variant="caption" fontWeight={700}>
                                    Observation ({formatNumber(item.x ?? 0)},{' '}
                                    {formatNumber(item.y)})
                                  </Typography>
                                  <Typography variant="body2">
                                    Actual Y: {formatNumber(item.y)}
                                  </Typography>
                                  {item.predicted !== undefined && (
                                    <Typography variant="body2" color="primary">
                                      Predicted ŷ: {formatNumber(item.predicted, 3)}
                                    </Typography>
                                  )}
                                  {item.residual !== undefined && (
                                    <Typography variant="body2" color="text.secondary">
                                      Residual e: {formatNumber(item.residual, 3)}
                                    </Typography>
                                  )}
                                </Paper>
                              );
                            }}
                          />
                          <Legend verticalAlign="top" height={32} />
                          <Scatter
                            name="Actual Observations"
                            data={regression.points}
                            dataKey="y"
                            fill={theme.palette.primary.main}
                          />
                          <Line
                            name="Best-Fit Regression Line"
                            data={chartLineData}
                            dataKey="lineY"
                            type="linear"
                            stroke={theme.palette.error.main}
                            strokeWidth={2.5}
                            dot={false}
                            activeDot={false}
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </Box>
                  </>
                ) : (
                  <Alert severity="info">
                    Provide at least 2 valid observations with distinct X values to
                    plot the scatter chart and regression line.
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Prediction Calculator */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                3. Prediction Calculator
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Enter study hours to predict marks"
                value={predictInput}
                onChange={(e) => {
                  setPredictInput(e.target.value);
                  onInteract?.();
                }}
                sx={{ mb: 2 }}
              />

              {predValid && predY !== null ? (
                <Stack spacing={1.5}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      borderColor: 'primary.main',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      PREDICTED OUTPUT (ŷ)
                    </Typography>
                    <Typography variant="h4" fontWeight={700} color="primary">
                      {formatNumber(predY, 3)}
                    </Typography>
                  </Paper>

                  <Typography variant="body2" color="text.secondary">
                    Calculated by substituting <strong>x = {formatNumber(predX)}</strong>{' '}
                    into the fitted equation:{' '}
                    <code>
                      ŷ = {formatNumber(regression.intercept, 4)} + (
                      {formatNumber(regression.slope, 4)}) × {formatNumber(predX)} ={' '}
                      {formatNumber(predY, 4)}
                    </code>
                    .
                  </Typography>

                  {isExtrapolating && (
                    <Alert
                      severity="warning"
                      icon={<WarningAmberIcon fontSize="inherit" />}
                    >
                      <strong>Extrapolation Notice:</strong> Input value{' '}
                      {formatNumber(predX)} is outside the training data range [
                      {formatNumber(regression.minX)}, {formatNumber(regression.maxX)}
                      ]. Predictions far outside the observed range can be
                      unreliable.
                    </Alert>
                  )}
                </Stack>
              ) : (
                <Alert severity="info">
                  Enter a valid number above once a regression line is fitted.
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Error Metrics Dashboard */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1.5}
              >
                <Typography variant="h6" fontWeight={600}>
                  4. Error Metrics Dashboard
                </Typography>
                <Chip
                  size="small"
                  icon={<InfoOutlinedIcon />}
                  label="Click any metric for formula & interpretation"
                  variant="outlined"
                />
              </Stack>

              <Grid container spacing={1.5}>
                {(Object.keys(METRIC_META) as MetricKey[]).map((key) => {
                  const meta = METRIC_META[key];
                  const val = metricValues[key];
                  return (
                    <Grid size={{ xs: 6, sm: 4 }} key={key}>
                      <Card variant="outlined">
                        <CardActionArea
                          onClick={() => setSelectedMetric(key)}
                          sx={{ p: 1.5 }}
                        >
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            fontWeight={600}
                          >
                            {meta.shortLabel}
                          </Typography>
                          <Typography variant="h5" fontWeight={700} mt={0.25}>
                            {regression.isValid ? formatNumber(val, 4) : '—'}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="primary"
                            display="block"
                            mt={0.5}
                          >
                            View details →
                          </Typography>
                        </CardActionArea>
                      </Card>
                    </Grid>
                  );
                })}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Actual vs Predicted Table */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                5. Actual vs Predicted Values & Residuals
              </Typography>
              {regression.isValid ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Study Hours (X)</TableCell>
                        <TableCell align="right">Actual Marks (y)</TableCell>
                        <TableCell align="right">Predicted Marks (ŷ)</TableCell>
                        <TableCell align="right">Residual (y − ŷ)</TableCell>
                        <TableCell align="right">Squared Residual (e²)</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {regression.points.map((pt) => (
                        <TableRow key={pt.id}>
                          <TableCell>{formatNumber(pt.x)}</TableCell>
                          <TableCell align="right">{formatNumber(pt.y)}</TableCell>
                          <TableCell align="right">
                            {formatNumber(pt.predicted, 4)}
                          </TableCell>
                          <TableCell align="right">
                            <Typography
                              component="span"
                              variant="body2"
                              color={
                                pt.residual > 0
                                  ? 'success.main'
                                  : pt.residual < 0
                                    ? 'warning.main'
                                    : 'text.primary'
                              }
                            >
                              {formatNumber(pt.residual, 4)}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            {formatNumber(pt.squaredResidual, 4)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Actual vs predicted values will appear here once at least 2 valid
                  observations are entered.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Metric Details Modal */}
      <Dialog
        open={selectedMetric !== null}
        onClose={() => setSelectedMetric(null)}
        maxWidth="sm"
        fullWidth
      >
        {selectedMetric && (
          <>
            <DialogTitle>{METRIC_META[selectedMetric].title}</DialogTitle>
            <DialogContent dividers>
              <Typography variant="body2" paragraph>
                {METRIC_META[selectedMetric].explanation}
              </Typography>
              <FormulaBlock
                latex={METRIC_META[selectedMetric].formula}
                label="Mathematical Formula"
              />
              <Divider sx={{ my: 1.5 }} />
              <Typography variant="subtitle2" fontWeight={600}>
                Current Calculated Value
              </Typography>
              <Typography variant="h4" fontWeight={700} color="primary" my={0.5}>
                {regression.isValid
                  ? formatNumber(metricValues[selectedMetric], 4)
                  : 'N/A'}
              </Typography>
              {regression.isValid && (
                <Typography variant="body2" color="text.secondary">
                  {METRIC_META[selectedMetric].interpret(
                    metricValues[selectedMetric],
                    regression.n,
                  )}
                </Typography>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedMetric(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};
