import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid2 as Grid,
  Paper,
  Slider,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  evaluateGradientDescentState,
  GD_PRESETS,
  GD_SAMPLE_DATASET,
  GDState,
  stepGradientDescent,
} from '../utils/gradientDescent';
import { formatNumber } from '../utils/metrics';

interface GradientDescentSimulatorProps {
  onInteract?: () => void;
}

export const GradientDescentSimulator: React.FC<
  GradientDescentSimulatorProps
> = ({ onInteract }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [learningRate, setLearningRate] = useState<number>(0.03);
  const [maxIterations, setMaxIterations] = useState<number>(150);
  const [initIntercept, setInitIntercept] = useState<number>(0);
  const [initSlope, setInitSlope] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const [history, setHistory] = useState<GDState[]>(() => [
    evaluateGradientDescentState(GD_SAMPLE_DATASET, 0, 0, 0),
  ]);

  const currentState = history[history.length - 1];
  const timerRef = useRef<number | null>(null);

  const resetSimulation = (
    b0 = initIntercept,
    b1 = initSlope,
  ) => {
    setIsRunning(false);
    setHistory([evaluateGradientDescentState(GD_SAMPLE_DATASET, b0, b1, 0)]);
  };

  const applyPreset = (presetId: 'small' | 'suitable' | 'large') => {
    const preset = GD_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setIsRunning(false);
    setLearningRate(preset.learningRate);
    setMaxIterations(preset.iterations);
    setInitIntercept(preset.initialIntercept);
    setInitSlope(preset.initialSlope);
    setHistory([
      evaluateGradientDescentState(
        GD_SAMPLE_DATASET,
        preset.initialIntercept,
        preset.initialSlope,
        0,
      ),
    ]);
    onInteract?.();
  };

  const handleStep = () => {
    onInteract?.();
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      if (last.iteration >= maxIterations || last.diverged) {
        setIsRunning(false);
        return prev;
      }
      const next = stepGradientDescent(GD_SAMPLE_DATASET, last, learningRate);
      return [...prev, next];
    });
  };

  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setHistory((prev) => {
        const last = prev[prev.length - 1];
        if (last.iteration >= maxIterations || last.diverged) {
          setIsRunning(false);
          return prev;
        }
        const next = stepGradientDescent(GD_SAMPLE_DATASET, last, learningRate);
        if (next.iteration >= maxIterations || next.diverged) {
          setIsRunning(false);
        }
        return [...prev, next];
      });
    }, 65);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, learningRate, maxIterations]);

  const regressionLineData = useMemo(() => {
    const xMin = 0.5;
    const xMax = 6.5;
    return [
      {
        x: xMin,
        lineY: currentState.intercept + currentState.slope * xMin,
      },
      {
        x: xMax,
        lineY: currentState.intercept + currentState.slope * xMax,
      },
    ];
  }, [currentState.intercept, currentState.slope]);

  const costChartData = useMemo(
    () =>
      history.map((h) => ({
        iteration: h.iteration,
        mse: Number.isFinite(h.mse) ? Number(h.mse.toFixed(4)) : null,
      })),
    [history],
  );

  return (
    <Box>
      <Typography variant="h2" gutterBottom>
        Explore Gradient Descent
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2.5}>
        Observe how Gradient Descent iteratively updates slope (β₁) and intercept
        (β₀) to minimize the Mean Squared Error cost function on the Student
        Marks dataset (X = [1..6], Y = [35..70]).
      </Typography>

      {/* Preset Comparison Buttons */}
      <Paper variant="outlined" sx={{ p: 1.75, mb: 3 }}>
        <Typography variant="caption" fontWeight={600} color="text.secondary" display="block" mb={1}>
          LEARNING RATE SCENARIOS:
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {GD_PRESETS.map((preset) => (
            <Button
              key={preset.id}
              size="small"
              variant={
                Math.abs(learningRate - preset.learningRate) < 1e-6
                  ? 'contained'
                  : 'outlined'
              }
              onClick={() => applyPreset(preset.id)}
            >
              {preset.label}
            </Button>
          ))}
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        {/* Controls */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Optimization Controls
              </Typography>

              <Box mb={2.5}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" fontWeight={500}>
                    Learning Rate (α)
                  </Typography>
                  <Chip size="small" label={learningRate.toFixed(4)} color="primary" />
                </Stack>
                <Slider
                  value={learningRate}
                  min={0.001}
                  max={0.08}
                  step={0.001}
                  onChange={(_, val) => {
                    setLearningRate(val as number);
                    onInteract?.();
                  }}
                  valueLabelDisplay="auto"
                />
              </Box>

              <Grid container spacing={1.5} mb={2.5}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Max Iterations"
                    value={maxIterations}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(1000, Number(e.target.value) || 1));
                      setMaxIterations(val);
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Initial Intercept (β₀)"
                    value={initIntercept}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      setInitIntercept(val);
                      resetSimulation(val, initSlope);
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Initial Slope (β₁)"
                    value={initSlope}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      setInitSlope(val);
                      resetSimulation(initIntercept, val);
                    }}
                  />
                </Grid>
              </Grid>

              <Stack direction="row" flexWrap="wrap" gap={1} mb={2.5}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<PlayArrowIcon />}
                  disabled={
                    isRunning ||
                    currentState.iteration >= maxIterations ||
                    currentState.diverged
                  }
                  onClick={() => {
                    onInteract?.();
                    setIsRunning(true);
                  }}
                >
                  Start
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PauseIcon />}
                  disabled={!isRunning}
                  onClick={() => setIsRunning(false)}
                >
                  Pause
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<SkipNextIcon />}
                  disabled={
                    isRunning ||
                    currentState.iteration >= maxIterations ||
                    currentState.diverged
                  }
                  onClick={handleStep}
                >
                  Step
                </Button>
                <Button
                  variant="text"
                  startIcon={<RestartAltIcon />}
                  onClick={() => resetSimulation(initIntercept, initSlope)}
                >
                  Reset
                </Button>
              </Stack>

              {/* Live Parameter Readout */}
              <Grid container spacing={1}>
                <Grid size={{ xs: 6 }}>
                  <Paper variant="outlined" sx={{ p: 1.25 }}>
                    <Typography variant="caption" color="text.secondary">
                      Iteration
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                      {currentState.iteration} / {maxIterations}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Paper variant="outlined" sx={{ p: 1.25 }}>
                    <Typography variant="caption" color="text.secondary">
                      Current MSE
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight={700}
                      color={currentState.diverged ? 'error' : 'primary'}
                    >
                      {currentState.diverged
                        ? 'Diverged'
                        : formatNumber(currentState.mse, 3)}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Paper variant="outlined" sx={{ p: 1.25 }}>
                    <Typography variant="caption" color="text.secondary">
                      Current Intercept (β₀)
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                      {formatNumber(currentState.intercept, 3)}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Paper variant="outlined" sx={{ p: 1.25 }}>
                    <Typography variant="caption" color="text.secondary">
                      Current Slope (β₁)
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                      {formatNumber(currentState.slope, 3)}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              {currentState.diverged && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  Cost diverged! The learning rate α = {learningRate.toFixed(4)} is
                  too large for this dataset, causing parameter updates to
                  overshoot the minimum. Click Reset and try a smaller α (e.g.
                  0.03).
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Visualizations */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2.5}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Regression Line Evolution During Optimization
                </Typography>
                <Box sx={{ width: '100%', height: 260 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      margin={{ top: 10, right: 20, bottom: 16, left: 4 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={isDark ? '#2d333b' : '#e2e8f0'}
                      />
                      <XAxis
                        type="number"
                        dataKey="x"
                        domain={[0, 7]}
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                      />
                      <YAxis
                        type="number"
                        domain={[0, 90]}
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                      />
                      <Tooltip />
                      <Legend verticalAlign="top" height={28} />
                      <Scatter
                        name="Training Observations"
                        data={GD_SAMPLE_DATASET}
                        dataKey="y"
                        fill={theme.palette.primary.main}
                      />
                      <Line
                        name="Current Regression Line"
                        data={regressionLineData}
                        dataKey="lineY"
                        stroke={theme.palette.error.main}
                        strokeWidth={2.5}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Cost (MSE) vs Iteration
                </Typography>
                <Box sx={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={costChartData}
                      margin={{ top: 10, right: 20, bottom: 16, left: 4 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={isDark ? '#2d333b' : '#e2e8f0'}
                      />
                      <XAxis
                        dataKey="iteration"
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                        label={{
                          value: 'Iteration',
                          position: 'insideBottom',
                          offset: -8,
                          fill: theme.palette.text.secondary,
                          fontSize: 12,
                        }}
                      />
                      <YAxis
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                      />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="mse"
                        name="MSE Cost"
                        stroke={theme.palette.secondary.main}
                        strokeWidth={2.5}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};
