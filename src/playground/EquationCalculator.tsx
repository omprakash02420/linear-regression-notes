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

interface EquationCalculatorProps {
  onInteract?: () => void;
}

export const EquationCalculator: React.FC<EquationCalculatorProps> = ({
  onInteract,
}) => {
  const [intercept, setIntercept] = useState('25');
  const [slope, setSlope] = useState('8');
  const [inputX, setInputX] = useState('5');

  const b0 = Number(intercept);
  const b1 = Number(slope);
  const x = Number(inputX);
  const valid =
    intercept.trim() !== '' &&
    slope.trim() !== '' &&
    inputX.trim() !== '' &&
    Number.isFinite(b0) &&
    Number.isFinite(b1) &&
    Number.isFinite(x);

  const yHat = valid ? b0 + b1 * x : 0;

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
          Interactive Regression Equation Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Enter the intercept <code>β₀</code>, slope <code>β₁</code>, and input{' '}
          <code>x</code> to compute <code>ŷ = β₀ + β₁x</code>.
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Intercept (β₀)"
              type="number"
              value={intercept}
              onChange={handleChange(setIntercept)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Slope (β₁)"
              type="number"
              value={slope}
              onChange={handleChange(setSlope)}
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 4 }}>
            <TextField
              fullWidth
              size="small"
              label="Input Value (x)"
              type="number"
              value={inputX}
              onChange={handleChange(setInputX)}
            />
          </Grid>
        </Grid>

        <Box mt={2}>
          {!valid ? (
            <Alert severity="warning">
              Enter valid numerical values for β₀, β₁, and x.
            </Alert>
          ) : (
            <FormulaBlock
              latex={`\\hat{y} = ${formatNumber(b0)} + (${formatNumber(b1)})(${formatNumber(x)}) = ${formatNumber(yHat)}`}
              label="Predicted Output"
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
