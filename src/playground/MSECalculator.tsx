import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { calculateErrorMetrics, formatNumber } from '../utils/metrics';

interface PairRow {
  id: string;
  actual: string;
  predicted: string;
}

const INITIAL_ROWS: PairRow[] = [
  { id: 'r1', actual: '50', predicted: '48' },
  { id: 'r2', actual: '60', predicted: '62' },
  { id: 'r3', actual: '70', predicted: '69' },
];

interface MSECalculatorProps {
  onInteract?: () => void;
}

export const MSECalculator: React.FC<MSECalculatorProps> = ({ onInteract }) => {
  const [rows, setRows] = useState<PairRow[]>(INITIAL_ROWS);

  const handleEdit = (
    id: string,
    field: 'actual' | 'predicted',
    value: string,
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
    onInteract?.();
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      { id: `r-${Date.now()}`, actual: '80', predicted: '78' },
    ]);
    onInteract?.();
  };

  const handleDeleteRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    onInteract?.();
  };

  const handleReset = () => {
    setRows(INITIAL_ROWS);
    onInteract?.();
  };

  const parsedActuals = rows.map((r) => Number(r.actual));
  const parsedPreds = rows.map((r) => Number(r.predicted));
  const allValid =
    rows.length > 0 &&
    rows.every(
      (r, idx) =>
        r.actual.trim() !== '' &&
        r.predicted.trim() !== '' &&
        Number.isFinite(parsedActuals[idx]) &&
        Number.isFinite(parsedPreds[idx]),
    );

  const metrics = allValid
    ? calculateErrorMetrics(parsedActuals, parsedPreds)
    : null;

  return (
    <Card sx={{ my: 2 }}>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
          mb={1.5}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              Interactive SSE & MSE Calculator
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Edit actual and predicted values to inspect each residual, squared
              residual, SSE, and MSE.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={handleAddRow}
            >
              Add Row
            </Button>
            <Button
              size="small"
              variant="text"
              startIcon={<RestartAltIcon />}
              onClick={handleReset}
            >
              Reset
            </Button>
          </Stack>
        </Stack>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Actual (yᵢ)</TableCell>
                <TableCell>Predicted (ŷᵢ)</TableCell>
                <TableCell align="right">Residual (eᵢ)</TableCell>
                <TableCell align="right">Squared Residual (eᵢ²)</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, idx) => {
                const y = Number(row.actual);
                const yHat = Number(row.predicted);
                const rowValid =
                  row.actual.trim() !== '' &&
                  row.predicted.trim() !== '' &&
                  Number.isFinite(y) &&
                  Number.isFinite(yHat);
                const res = rowValid ? y - yHat : null;
                const sq = res !== null ? res * res : null;

                return (
                  <TableRow key={row.id}>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={row.actual}
                        onChange={(e) =>
                          handleEdit(row.id, 'actual', e.target.value)
                        }
                        sx={{ width: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={row.predicted}
                        onChange={(e) =>
                          handleEdit(row.id, 'predicted', e.target.value)
                        }
                        sx={{ width: 100 }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      {res !== null ? formatNumber(res) : '—'}
                    </TableCell>
                    <TableCell align="right">
                      {sq !== null ? formatNumber(sq) : '—'}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteRow(row.id)}
                        disabled={rows.length <= 1}
                        aria-label="Delete row"
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Box mt={2}>
          {!allValid || !metrics ? (
            <Alert severity="warning">
              Please fill in valid numerical values in every row.
            </Alert>
          ) : (
            <Stack direction="row" flexWrap="wrap" gap={1.5}>
              <Chip
                color="primary"
                label={`Observations (n) = ${metrics.n}`}
              />
              <Chip
                color="secondary"
                label={`SSE = ${formatNumber(metrics.sse)}`}
              />
              <Chip
                color="primary"
                variant="outlined"
                label={`MSE = SSE / n = ${formatNumber(metrics.mse)}`}
              />
              <Chip
                variant="outlined"
                label={`RMSE = ${formatNumber(metrics.rmse)}`}
              />
              <Chip
                variant="outlined"
                label={`MAE = ${formatNumber(metrics.mae)}`}
              />
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
