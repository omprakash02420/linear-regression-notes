import { Topic } from '../types';

export const evaluationTopic: Topic = {
  id: 'evaluation',
  number: '7',
  title: '7. Evaluation Metrics for Linear Regression',
  shortTitle: 'Evaluation Metrics',
  description:
    'Measure regression performance using MAE, MSE, RMSE, R-squared, and Adjusted R-squared.',
  subtopics: [
    {
      id: '7-1-mae',
      code: '7.1',
      title: '7.1 Mean Absolute Error (MAE)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Training a model is not enough. We must also determine how well it predicts unseen data. Evaluation metrics help us measure the difference between actual and predicted values. The four important metrics are: 1. Mean Absolute Error (MAE), 2. Mean Squared Error (MSE), 3. Root Mean Squared Error (RMSE), 4. R-squared (R²).',
        },
        {
          type: 'definition',
          title: 'Mean Absolute Error (MAE)',
          text: 'MAE measures the average absolute difference between actual and predicted values. The absolute value removes the negative sign.',
        },
        {
          type: 'formula',
          latex: '\\boxed{\\text{MAE} = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|}',
          label: 'MAE Formula',
        },
        {
          type: 'example',
          title: 'Numerical Example: Calculating MAE',
          body: [
            {
              kind: 'table',
              headers: ['Actual', 'Predicted', 'Absolute error'],
              rows: [
                ['50', '48', '2'],
                ['60', '62', '2'],
                ['70', '69', '1'],
              ],
            },
            {
              kind: 'formula',
              latex: '\\text{MAE} = \\frac{2 + 2 + 1}{3}',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{MAE} = 1.67}',
            },
            {
              kind: 'text',
              value:
                'Interpretation: The average absolute prediction error is approximately 1.67 marks.',
            },
          ],
        },
      ],
    },
    {
      id: '7-2-mse',
      code: '7.2',
      title: '7.2 Mean Squared Error (MSE)',
      blocks: [
        {
          type: 'definition',
          title: 'Mean Squared Error (MSE)',
          text: 'MSE calculates the average of squared prediction errors. MSE gives more weight to larger errors.',
        },
        {
          type: 'formula',
          latex:
            '\\boxed{\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}',
          label: 'MSE Formula',
        },
        {
          type: 'example',
          title: 'Numerical Example: MSE on the Same Data',
          body: [
            {
              kind: 'text',
              value: 'Using the same example:',
            },
            {
              kind: 'formula',
              latex: '\\text{MSE} = \\frac{4 + 4 + 1}{3}',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{MSE} = 3}',
            },
          ],
        },
      ],
    },
    {
      id: '7-3-rmse',
      code: '7.3',
      title: '7.3 Root Mean Squared Error (RMSE)',
      blocks: [
        {
          type: 'definition',
          title: 'Root Mean Squared Error (RMSE)',
          text: 'RMSE is the square root of MSE. RMSE is expressed in the same unit as the target variable. If the target is marks, RMSE is measured in marks.',
        },
        {
          type: 'formula',
          latex: '\\boxed{\\text{RMSE} = \\sqrt{\\text{MSE}}}',
          label: 'RMSE Formula',
        },
        {
          type: 'example',
          title: 'Numerical Example: RMSE Calculation',
          body: [
            {
              kind: 'text',
              value: 'Using the previous example:',
            },
            {
              kind: 'formula',
              latex: '\\text{RMSE} = \\sqrt{3}',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{RMSE} \\approx 1.73}',
            },
          ],
        },
      ],
    },
    {
      id: '7-4-r-squared',
      code: '7.4',
      title: '7.4 R-squared (R²)',
      blocks: [
        {
          type: 'definition',
          title: 'R-squared (Coefficient of Determination)',
          text: 'R-squared measures how much of the variation in the target variable is explained by the model relative to a baseline that predicts the mean of the target.',
        },
        {
          type: 'formula',
          latex:
            '\\boxed{R^2 = 1 - \\frac{SS_{\\text{res}}}{SS_{\\text{tot}}}}',
          label: 'R-squared Formula',
        },
        {
          type: 'formula',
          latex: 'SS_{\\text{res}} = \\sum (y_i - \\hat{y}_i)^2',
        },
        {
          type: 'formula',
          latex: 'SS_{\\text{tot}} = \\sum (y_i - \\bar{y})^2',
        },
        {
          type: 'list',
          items: [
            '$SS_{\\text{res}}$ = Residual sum of squares.',
            '$SS_{\\text{tot}}$ = Total sum of squares.',
            '$\\bar{y}$ = Mean of actual target values.',
          ],
        },
        {
          type: 'example',
          title: 'Numerical Example: Calculating R²',
          body: [
            {
              kind: 'text',
              value: 'Suppose:',
            },
            {
              kind: 'formula',
              latex: 'SS_{\\text{res}} = 20, \\quad SS_{\\text{tot}} = 100',
            },
            {
              kind: 'text',
              value: 'Then:',
            },
            {
              kind: 'formula',
              latex: 'R^2 = 1 - \\frac{20}{100} = 1 - 0.2',
            },
            {
              kind: 'formula',
              latex: '\\boxed{R^2 = 0.8}',
            },
            {
              kind: 'text',
              value:
                'The model has an R-squared value of 0.8, or 80%. This means that the model explains 80% of the variation in the target variable relative to the mean-prediction baseline on the evaluated dataset.',
            },
          ],
        },
        {
          type: 'warning',
          title: 'Common Misconception',
          text: 'It does not mean that 80% of predictions are correct.',
        },
      ],
    },
    {
      id: '7-5-understanding-r-squared',
      code: '7.5',
      title: '7.5 Understanding R² Values',
      blocks: [
        {
          type: 'table',
          headers: ['R² value', 'General interpretation'],
          rows: [
            ['1.0', 'Perfect fit on the evaluated observations'],
            ['0.9', 'Strong explanatory performance'],
            ['0.7', 'Substantial variation explained'],
            ['0.5', 'Half of the variation explained'],
            [
              '0.0',
              'No improvement over predicting the mean, under the standard evaluation definition',
            ],
            [
              'Negative',
              'Worse than predicting the mean on the evaluation data',
            ],
          ],
        },
        {
          type: 'note',
          title: 'Interpretation Guidelines',
          text: 'These are general interpretations, not universal performance thresholds. R-squared can be negative on test data when the model performs worse than the mean-prediction baseline.',
        },
      ],
    },
    {
      id: '7-6-adjusted-r-squared',
      code: '7.6',
      title: '7.6 Adjusted R-squared',
      blocks: [
        {
          type: 'paragraph',
          text: 'In multiple linear regression, adding more features can increase or leave unchanged the training R-squared value, even if the new features are not useful.',
        },
        {
          type: 'paragraph',
          text: 'Adjusted R-squared accounts for the number of predictors and the number of observations.',
        },
        {
          type: 'paragraph',
          text: 'Formula (partial text from supplied source): Adjusted R² = 1 - (1 - R²) \\frac{...}',
        },
        {
          type: 'incomplete',
          title: 'Section 7.6 Requires Completion',
          reason:
            'The supplied 34-page source document terminates on page 34 mid-formula ("Adjusted R^2 = 1-(1-R^2)\\frac"). The remainder of the Adjusted R-squared formula, symbol definitions, and worked example require completion from the rest of the source notes.',
        },
      ],
    },
  ],
};
