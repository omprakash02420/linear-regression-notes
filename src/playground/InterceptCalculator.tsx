import React, { useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid2 as Grid,
  TextField,
  Typography,
} from '@mui/material';
import { FormulaBlock } from '../components/FormulaBlock';
import { formatNumber } from '../utils/metrics';

interface InterceptCalculatorProps {
  onInteract?: () => void;
}

export const InterceptCalculator: React.FC<InterceptCalculatorProps> = ({
  onInteract,
}) => {
  const [slope, setSlope] = useState('10');
  const [xVal, setXVal] = useState('2');
  const [yVal, setYVal] = useState('40');

  const m = Number(slope);
  const x = Number(xVal);
  const y = Number(yVal);
  const valid =
    slope.trim() !== '' &&
    xVal.trim() !== '' &&
    yVal.trim() !== '' &&
    Number.isFinite(m) &&
    Number.isFinite(x) &&
    Number.isFinite(y);

  const intercept = valid ? y - m * x : 0;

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
          Interactive Intercept Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Given the slope <code>m</code> and one point <code>(x, y)</code> on
          the line, calculate the Y-intercept <code>c = y − m·x</code>.
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Slope (m)"
              type="number"
              value={slope}
              onChange={handleChange(setSlope)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Point X (x)"
              type="number"
              value={xVal}
              onChange={handleChange(setXVal)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Point Y (y)"
              type="number"
              value={yVal}
              onChange={handleChange(setYVal)}
            />
          </Grid>
        </Grid>

        <Box mt={2}>
          {!valid ? (
            <Alert severity="warning">
              Please enter valid numerical values for slope, x, and y.
            </Alert>
          ) : (
            <>
              <FormulaBlock
                latex={`c = y - m x = ${formatNumber(y)} - (${formatNumber(m)})(${formatNumber(x)}) = ${formatNumber(intercept)}`}
              />
              <Alert severity="info">
                The line crosses the Y-axis at <strong>(0, {formatNumber(intercept)})</strong>,
                giving the line equation{' '}
                <strong>
                  y = {formatNumber(m)}x {intercept >= 0 ? '+' : '−'}{' '}
                  {formatNumber(Math.abs(intercept))}
                </strong>
                .
              </Alert>
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
