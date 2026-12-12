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
import { calculateResidual, formatNumber } from '../utils/metrics';

interface ResidualCalculatorProps {
  onInteract?: () => void;
}

export const ResidualCalculator: React.FC<ResidualCalculatorProps> = ({
  onInteract,
}) => {
  const [actual, setActual] = useState('40');
  const [predicted, setPredicted] = useState('42');

  const y = Number(actual);
  const yHat = Number(predicted);
  const valid =
    actual.trim() !== '' &&
    predicted.trim() !== '' &&
    Number.isFinite(y) &&
    Number.isFinite(yHat);

  const residual = valid ? calculateResidual(y, yHat) : 0;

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
          Interactive Residual Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Calculate the residual <code>e = y − ŷ</code> and see whether the
          model overestimated or underestimated.
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              size="small"
              label="Actual Value (y)"
              type="number"
              value={actual}
              onChange={handleChange(setActual)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              size="small"
              label="Predicted Value (ŷ)"
              type="number"
              value={predicted}
              onChange={handleChange(setPredicted)}
            />
          </Grid>
        </Grid>

        <Box mt={2}>
          {!valid ? (
            <Alert severity="warning">
              Please enter valid numbers for actual and predicted values.
            </Alert>
          ) : (
            <>
              <FormulaBlock
                latex={`e = y - \\hat{y} = ${formatNumber(y)} - (${formatNumber(yHat)}) = ${formatNumber(residual)}`}
              />
              <Alert
                severity={
                  Math.abs(residual) < 1e-12
                    ? 'success'
                    : residual > 0
                      ? 'info'
                      : 'warning'
                }
              >
                {Math.abs(residual) < 1e-12 ? (
                  <>
                    <strong>Zero residual (e = 0):</strong> The predicted value
                    matches the actual value exactly.
                  </>
                ) : residual > 0 ? (
                  <>
                    <strong>Positive residual (e = {formatNumber(residual)}):</strong>{' '}
                    The actual value is greater than the predicted value — the
                    model <strong>underestimated</strong> by{' '}
                    {formatNumber(residual)}.
                  </>
                ) : (
                  <>
                    <strong>Negative residual (e = {formatNumber(residual)}):</strong>{' '}
                    The actual value is smaller than the predicted value — the
                    model <strong>overestimated</strong> by{' '}
                    {formatNumber(Math.abs(residual))}.
                  </>
                )}
              </Alert>
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
