# ML Interactive Notes — Linear Regression in Machine Learning

An interactive digital learning platform for B.Tech CSE and CSE (Data Science) students covering **Module 1: Linear Regression in Machine Learning**.

## Features

- **Structured Digital Notes** with KaTeX mathematical notation, definitions, real-life examples, numerical derivations, comparison tables, and copyable Scikit-learn Python code.
- **Universal Search & Internal Topic Filter** across headings, definitions, formulas, examples, and Python code with highlighted snippets and direct section navigation.
- **Linear Regression Playground**: Editable Study Hours & Marks dataset, live Ordinary Least Squares ($\beta_0, \beta_1$) calculation, interactive Recharts scatter plot with best-fit line, prediction calculator with extrapolation notice, residuals table, and clickable SSE/MSE/MAE/RMSE/$R^2$ cards.
- **Explore Gradient Descent Simulator**: Real gradient calculations for MSE cost, learning rate ($\alpha$) slider, presets for small/suitable/divergent rates, start/pause/step/reset controls, live regression line evolution, and cost-vs-iteration chart.
- **Multiple Linear Regression Playground**: House-price prediction using Householder QR least squares without explicit matrix inversion, with rank-deficiency detection.
- **Concept Calculators**: Embedded Slope, Intercept, Residual, Regression Equation, and SSE/MSE calculators.
- **Light & Dark Theme + Progress Tracking**: Persisted automatically in `localStorage`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Tests

```bash
npm test
npm run build
```

## Deploying on Vercel

Connect this repository to Vercel with the default Vite preset (`npm run build`, output directory `dist`). A `vercel.json` SPA rewrite configuration is included.
