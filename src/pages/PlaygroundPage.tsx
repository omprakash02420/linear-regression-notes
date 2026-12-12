import React from 'react';
import { Box, Grid2 as Grid, Paper, Tab, Tabs, Typography } from '@mui/material';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RegressionPlayground } from '../playground/RegressionPlayground';
import { GradientDescentSimulator } from '../playground/GradientDescentSimulator';
import { MultipleRegression } from '../playground/MultipleRegression';
import { SlopeCalculator } from '../playground/SlopeCalculator';
import { InterceptCalculator } from '../playground/InterceptCalculator';
import { ResidualCalculator } from '../playground/ResidualCalculator';
import { MSECalculator } from '../playground/MSECalculator';
import { EquationCalculator } from '../playground/EquationCalculator';

interface PlaygroundPageProps {
  activeTab: number;
  onTabChange: (tab: number) => void;
  onNavigateHome: () => void;
  onPlaygroundInteract: (activityId: string) => void;
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({
  activeTab,
  onTabChange,
  onNavigateHome,
  onPlaygroundInteract,
}) => {
  return (
    <Box>
      <Breadcrumbs
        items={[
          { label: 'Dashboard', onClick: onNavigateHome },
          { label: 'Interactive Playground' },
        ]}
      />

      <Paper variant="outlined" sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(_, val) => onTabChange(val)}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="Playground sections"
        >
          <Tab label="Linear Regression Playground" />
          <Tab label="Explore Gradient Descent" />
          <Tab label="Multiple Linear Regression" />
          <Tab label="Concept Calculators" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <RegressionPlayground
          onInteract={() => onPlaygroundInteract('regression-playground')}
        />
      )}

      {activeTab === 1 && (
        <GradientDescentSimulator
          onInteract={() => onPlaygroundInteract('gradient-descent-simulator')}
        />
      )}

      {activeTab === 2 && (
        <MultipleRegression
          onInteract={() => onPlaygroundInteract('multiple-regression')}
        />
      )}

      {activeTab === 3 && (
        <Box>
          <Typography variant="h2" gutterBottom>
            Mathematical Concept Playgrounds
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Practice individual mathematical building blocks of Linear Regression
            before fitting full models.
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <SlopeCalculator
                onInteract={() => onPlaygroundInteract('slope-calculator')}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <InterceptCalculator
                onInteract={() => onPlaygroundInteract('intercept-calculator')}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <ResidualCalculator
                onInteract={() => onPlaygroundInteract('residual-calculator')}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <EquationCalculator
                onInteract={() => onPlaygroundInteract('equation-calculator')}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <MSECalculator
                onInteract={() => onPlaygroundInteract('sse-mse-calculator')}
              />
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};
