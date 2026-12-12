import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { FormulaBlock } from '../components/FormulaBlock';
import { formatNumber } from '../utils/metrics';
import {
  DEFAULT_HOUSE_DATASET,
  HousePriceRow,
  solveMultipleLinearRegression,
} from '../utils/multipleRegression';

interface EditableHouseRow {
  id: string;
  area: string;
  bedrooms: string;
  distance: string;
  price: string;
}

function toEditable(rows: HousePriceRow[]): EditableHouseRow[] {
  return rows.map((r) => ({
    id: r.id,
    area: String(r.area),
    bedrooms: String(r.bedrooms),
    distance: String(r.distance),
    price: String(r.price),
  }));
}

interface MultipleRegressionProps {
  onInteract?: () => void;
}

export const MultipleRegression: React.FC<MultipleRegressionProps> = ({
  onInteract,
}) => {
  const [rows, setRows] = useState<EditableHouseRow[]>(() =>
    toEditable(DEFAULT_HOUSE_DATASET),
  );
  const [predArea, setPredArea] = useState('1000');
  const [predBedrooms, setPredBedrooms] = useState('3');
  const [predDistance, setPredDistance] = useState('5');

  const handleEdit = (
    id: string,
    field: keyof Omit<EditableHouseRow, 'id'>,
    value: string,
  ) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    );
    onInteract?.();
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}`,
        area: '1400',
        bedrooms: '3',
        distance: '4',
        price: '56',
      },
    ]);
    onInteract?.();
  };

  const handleDeleteRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    onInteract?.();
  };

  const handleReset = () => {
    setRows(toEditable(DEFAULT_HOUSE_DATASET));
    onInteract?.();
  };

  const parsed = useMemo(() => {
    const featureRows: number[][] = [];
    const targets: number[] = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const a = Number(r.area);
      const b = Number(r.bedrooms);
      const d = Number(r.distance);
      const p = Number(r.price);
      if (
        [r.area, r.bedrooms, r.distance, r.price].some((v) => v.trim() === '') ||
        ![a, b, d, p].every(Number.isFinite)
      ) {
        return {
          validInput: false,
          message: `Row ${i + 1} contains empty or invalid numbers.`,
          featureRows: [],
          targets: [],
        };
      }
      featureRows.push([a, b, d]);
      targets.push(p);
    }
    return { validInput: true, message: '', featureRows, targets };
  }, [rows]);

  const result = useMemo(() => {
    if (!parsed.validInput) return null;
    return solveMultipleLinearRegression(parsed.featureRows, parsed.targets);
  }, [parsed]);

  const predValid =
    result?.isValid &&
    [predArea, predBedrooms, predDistance].every(
      (v) => v.trim() !== '' && Number.isFinite(Number(v)),
    );

  const predictedPrice =
    predValid && result
      ? result.intercept +
        result.coefficients[0] * Number(predArea) +
        result.coefficients[1] * Number(predBedrooms) +
        result.coefficients[2] * Number(predDistance)
      : null;

  const formatTerm = (coef: number, symbol: string) =>
    `${coef >= 0 ? '+' : '-'} ${formatNumber(Math.abs(coef), 4)}${symbol}`;

  const equationLatex = result?.isValid
    ? `\\hat{y} = ${formatNumber(result.intercept, 4)} ${formatTerm(result.coefficients[0], 'x_1')} ${formatTerm(result.coefficients[1], 'x_2')} ${formatTerm(result.coefficients[2], 'x_3')}`
    : '\\hat{y} = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3';

  return (
    <Box>
      <Typography variant="h2" gutterBottom>
        Multiple Linear Regression Playground
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2.5}>
        House-Price Prediction using 3 input features: House Area (x₁, sq. ft.),
        Number of Bedrooms (x₂), and Distance from City Centre (x₃, km) to
        predict House Price (ŷ, ₹ lakh). Computed using Householder QR least
        squares without explicit matrix inversion.
      </Typography>

      <Grid container spacing={3}>
        {/* Editable Dataset */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={1}
                mb={1.5}
              >
                <Typography variant="h6" fontWeight={600}>
                  1. House Price Dataset
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddRow}
                  >
                    Add Row
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<RestartAltIcon />}
                    onClick={handleReset}
                  >
                    Reset Default
                  </Button>
                </Stack>
              </Stack>

              {!parsed.validInput && (
                <Alert severity="warning" sx={{ mb: 1.5 }}>
                  {parsed.message}
                </Alert>
              )}

              {result && !result.isValid && (
                <Alert severity="error" sx={{ mb: 1.5 }}>
                  {result.errorMessage}
                </Alert>
              )}

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Area (x₁)</TableCell>
                      <TableCell>Bedrooms (x₂)</TableCell>
                      <TableCell>Distance (x₃)</TableCell>
                      <TableCell>Price ₹ lakh (y)</TableCell>
                      <TableCell align="center">Delete</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row, idx) => (
                      <TableRow key={row.id}>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.area}
                            onChange={(e) =>
                              handleEdit(row.id, 'area', e.target.value)
                            }
                            sx={{ width: 92 }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.bedrooms}
                            onChange={(e) =>
                              handleEdit(row.id, 'bedrooms', e.target.value)
                            }
                            sx={{ width: 75 }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.distance}
                            onChange={(e) =>
                              handleEdit(row.id, 'distance', e.target.value)
                            }
                            sx={{ width: 75 }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            type="number"
                            value={row.price}
                            onChange={(e) =>
                              handleEdit(row.id, 'price', e.target.value)
                            }
                            sx={{ width: 85 }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteRow(row.id)}
                            aria-label={`Delete house row ${idx + 1}`}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Learned Model & Prediction */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={2.5}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  2. Learned Equation & Coefficients
                </Typography>

                <FormulaBlock
                  latex={equationLatex}
                  label="Multiple Linear Regression Equation"
                />

                {result?.isValid ? (
                  <Grid container spacing={1.25}>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 1.25 }}>
                        <Typography variant="caption" color="text.secondary">
                          Intercept (β₀)
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {formatNumber(result.intercept, 4)}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 1.25 }}>
                        <Typography variant="caption" color="text.secondary">
                          Area Coef (β₁)
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {formatNumber(result.coefficients[0], 4)}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 1.25 }}>
                        <Typography variant="caption" color="text.secondary">
                          Bedrooms Coef (β₂)
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {formatNumber(result.coefficients[1], 4)}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <Paper variant="outlined" sx={{ p: 1.25 }}>
                        <Typography variant="caption" color="text.secondary">
                          Distance Coef (β₃)
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {formatNumber(result.coefficients[2], 4)}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    Coefficients will appear when the dataset has sufficient
                    independent observations.
                  </Typography>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  3. Predict House Price
                </Typography>
                <Grid container spacing={1.5} mb={2}>
                  <Grid size={{ xs: 4 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="Area (sq.ft)"
                      value={predArea}
                      onChange={(e) => {
                        setPredArea(e.target.value);
                        onInteract?.();
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="Bedrooms"
                      value={predBedrooms}
                      onChange={(e) => {
                        setPredBedrooms(e.target.value);
                        onInteract?.();
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="Distance (km)"
                      value={predDistance}
                      onChange={(e) => {
                        setPredDistance(e.target.value);
                        onInteract?.();
                      }}
                    />
                  </Grid>
                </Grid>

                {predictedPrice !== null ? (
                  <Paper
                    variant="outlined"
                    sx={{ p: 2, textAlign: 'center', borderColor: 'primary.main' }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      PREDICTED HOUSE PRICE
                    </Typography>
                    <Typography variant="h4" fontWeight={700} color="primary">
                      ₹{formatNumber(predictedPrice, 2)} lakh
                    </Typography>
                  </Paper>
                ) : (
                  <Alert severity="info">
                    Enter valid feature values once the model is fitted.
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Evaluation & Actual vs Predicted */}
        {result?.isValid && (
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                  mb={2}
                >
                  <Typography variant="h6" fontWeight={600}>
                    4. Evaluation Metrics & Actual vs Predicted Prices
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    <Chip label={`SSE: ${formatNumber(result.sse, 3)}`} />
                    <Chip label={`MSE: ${formatNumber(result.mse, 3)}`} />
                    <Chip label={`MAE: ${formatNumber(result.mae, 3)}`} />
                    <Chip label={`RMSE: ${formatNumber(result.rmse, 3)}`} />
                    <Chip
                      color="primary"
                      label={`R²: ${formatNumber(result.r2, 4)}`}
                    />
                    <Chip
                      color="secondary"
                      label={`Adj R²: ${result.adjustedR2 !== null ? formatNumber(result.adjustedR2, 4) : 'N/A'}`}
                    />
                  </Stack>
                </Stack>

                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Area</TableCell>
                        <TableCell>Bedrooms</TableCell>
                        <TableCell>Distance</TableCell>
                        <TableCell align="right">Actual Price (₹ lakh)</TableCell>
                        <TableCell align="right">Predicted Price (₹ lakh)</TableCell>
                        <TableCell align="right">Residual</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {parsed.featureRows.map((feat, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{feat[0]}</TableCell>
                          <TableCell>{feat[1]}</TableCell>
                          <TableCell>{feat[2]}</TableCell>
                          <TableCell align="right">
                            {formatNumber(parsed.targets[idx], 2)}
                          </TableCell>
                          <TableCell align="right">
                            {formatNumber(result.predictions[idx], 3)}
                          </TableCell>
                          <TableCell align="right">
                            {formatNumber(result.residuals[idx], 3)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};
