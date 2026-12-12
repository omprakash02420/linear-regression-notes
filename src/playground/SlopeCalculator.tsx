import React, { useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid2 as Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { FormulaBlock } from '../components/FormulaBlock';
import { formatNumber } from '../utils/metrics';

interface SlopeCalculatorProps {
  onInteract?: () => void;
}

export const SlopeCalculator: React.FC<SlopeCalculatorProps> = ({
  onInteract,
}) => {
  const [x1, setX1] = useState('2');
  const [y1, setY1] = useState('40');
  const [x2, setX2] = useState('4');
  const [y2, setY2] = useState('60');

  const nX1 = Number(x1);
  const nY1 = Number(y1);
  const nX2 = Number(x2);
  const nY2 = Number(y2);

  const valid =
    x1.trim() !== '' &&
    y1.trim() !== '' &&
    x2.trim() !== '' &&
    y2.trim() !== '' &&
    Number.isFinite(nX1) &&
    Number.isFinite(nY1) &&
    Number.isFinite(nX2) &&
    Number.isFinite(nY2);

  const dx = nX2 - nX1;
  const dy = nY2 - nY1;
  const isVertical = valid && Math.abs(dx) < 1e-12;
  const slope = valid && !isVertical ? dy / dx : null;

  const handleChange =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value);
      onInteract?.();
    };

  return (
    <Card sx={{ my: 2 }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          Interactive Slope Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Enter coordinates for two points to compute{' '}
          <code>m = (y₂ − y₁) / (x₂ − x₁)</code>.
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 6, sm: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="x₁"
              type="number"
              value={x1}
              onChange={handleChange(setX1)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="y₁"
              type="number"
              value={y1}
              onChange={handleChange(setY1)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="x₂"
              type="number"
              value={x2}
              onChange={handleChange(setX2)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="y₂"
              type="number"
              value={y2}
              onChange={handleChange(setY2)}
            />
          </Grid>
        </Grid>

        <Box mt={2}>
          {!valid ? (
            <Alert severity="warning">
              Please enter valid numbers for all four coordinates.
            </Alert>
          ) : isVertical ? (
            <Alert severity="error">
              Undefined slope: x₁ equals x₂ ({formatNumber(nX1)}), so the
              denominator (x₂ − x₁) is zero (a vertical line).
            </Alert>
          ) : (
            <Stack spacing={1.5}>
              <FormulaBlock
                latex={`m = \\frac{${formatNumber(nY2)} - (${formatNumber(nY1)})}{${formatNumber(nX2)} - (${formatNumber(nX1)})} = \\frac{${formatNumber(dy)}}{${formatNumber(dx)}} = ${formatNumber(slope!)}`}
              />
              <Alert severity="info">
                <strong>Slope m = {formatNumber(slope!)}:</strong>{' '}
                {slope! > 0
                  ? `Positive relationship — for every 1-unit increase in X, Y increases by ${formatNumber(slope!)} units.`
                  : slope! < 0
                    ? `Negative relationship — for every 1-unit increase in X, Y decreases by ${formatNumber(Math.abs(slope!))} units.`
                    : 'Zero slope — Y stays constant as X changes (horizontal line).'}
              </Alert>
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
