import { Topic } from '../types';

export const mathematicalFoundationTopic: Topic = {
  id: 'mathematical-foundation',
  number: '3',
  title: '3. Mathematical Foundation of Linear Regression',
  shortTitle: 'Mathematical Foundation',
  description:
    'Master coordinates, scatter plots, slope, intercept, residuals, Sum of Squared Errors (SSE), and Ordinary Least Squares (OLS) step-by-step.',
  subtopics: [
    {
      id: '3-1-understanding-coordinates',
      code: '3.1',
      title: '3.1 Understanding Coordinates',
      blocks: [
        {
          type: 'paragraph',
          text: 'Before implementing Linear Regression in Python, we need to understand a few mathematical concepts. Don’t worry! We will build them one by one.',
        },
        {
          type: 'paragraph',
          text: 'A coordinate represents the position of a point on a graph. A two-dimensional graph has two axes:',
        },
        {
          type: 'list',
          items: ['X-axis: Horizontal axis.', 'Y-axis: Vertical axis.'],
        },
        {
          type: 'paragraph',
          text: 'A point is represented as:',
        },
        {
          type: 'formula',
          latex: '(x, y)',
        },
        {
          type: 'paragraph',
          text: 'For example, the point $(3, 50)$ means:',
        },
        {
          type: 'list',
          items: ['X-coordinate = 3', 'Y-coordinate = 50'],
        },
        {
          type: 'paragraph',
          text: 'In our student-performance example, X represents study hours and Y represents marks. Therefore, $(3, 50)$ means that a student studied for 3 hours and obtained 50 marks.',
        },
      ],
    },
    {
      id: '3-2-scatter-plot',
      code: '3.2',
      title: '3.2 Scatter Plot',
      blocks: [
        {
          type: 'definition',
          title: 'Scatter Plot',
          text: 'A scatter plot is a graphical representation of data points. Each observation is represented as a point on a graph.',
        },
        {
          type: 'table',
          caption: 'Example Data Points',
          headers: ['Study hours (X)', 'Marks (Y)'],
          rows: [
            ['1', '35'],
            ['2', '40'],
            ['3', '50'],
            ['4', '55'],
            ['5', '65'],
          ],
        },
        {
          type: 'paragraph',
          text: 'A scatter plot helps us understand whether the variables have a relationship. Common patterns include:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Positive relationship: As X increases, Y generally increases.',
            'Negative relationship: As X increases, Y generally decreases.',
            'No clear linear relationship: Changes in X do not show a consistent linear trend in Y.',
          ],
        },
        {
          type: 'paragraph',
          text: 'A scatter plot is often one of the first visualizations performed before fitting a regression model.',
        },
      ],
    },
    {
      id: '3-3-positive-negative-relationships',
      code: '3.3',
      title: '3.3 Positive and Negative Relationships',
      blocks: [
        {
          type: 'paragraph',
          text: 'Positive relationship: Suppose the number of study hours increases and examination marks also tend to increase. This is a positive relationship. The fitted line generally slopes upwards from left to right.',
        },
        {
          type: 'paragraph',
          text: 'Negative relationship: Suppose the age of a vehicle increases and its resale value generally decreases. This is a negative relationship. The fitted line generally slopes downwards from left to right.',
        },
        {
          type: 'paragraph',
          text: 'No clear linear relationship: Suppose a dataset contains two variables that do not show a consistent straight-line trend. In such a situation, a linear regression model may not be useful.',
        },
        {
          type: 'remember',
          title: 'Correlation vs Causation',
          items: [
            'Remember that a scatter plot showing a trend does not prove that one variable causes the other.',
          ],
        },
      ],
    },
    {
      id: '3-4-slope',
      code: '3.4',
      title: '3.4 Slope of a Straight Line',
      blocks: [
        {
          type: 'definition',
          title: 'Slope (m)',
          text: 'The slope represents the rate of change of Y with respect to X. It tells us how much Y changes when X increases by one unit.',
        },
        {
          type: 'formula',
          latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
          label: 'Slope Formula',
        },
        {
          type: 'example',
          title: 'Numerical Example: Slope Calculation',
          body: [
            {
              kind: 'text',
              value: 'Suppose we have two points:',
            },
            {
              kind: 'formula',
              latex: '(2, 40), (4, 60)',
            },
            {
              kind: 'text',
              value: 'Then:',
            },
            {
              kind: 'formula',
              latex: 'm = \\frac{60 - 40}{4 - 2}',
            },
            {
              kind: 'formula',
              latex: 'm = \\frac{20}{2}',
            },
            {
              kind: 'formula',
              latex: '\\boxed{m = 10}',
            },
            {
              kind: 'text',
              value:
                'Interpretation: For every additional unit increase in X, Y increases by 10 units along this line.',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'slope-calculator',
          title: 'Try It Yourself: Slope Calculator',
          description:
            'Enter two points (x₁, y₁) and (x₂, y₂) to compute the slope immediately and interpret the rate of change.',
        },
      ],
    },
    {
      id: '3-5-intercept',
      code: '3.5',
      title: '3.5 Intercept',
      blocks: [
        {
          type: 'definition',
          title: 'Y-Intercept',
          text: 'The intercept is the point where a straight line crosses the Y-axis. It represents the predicted value of Y when X is zero.',
        },
        {
          type: 'example',
          title: 'Example: Finding the Intercept',
          body: [
            {
              kind: 'text',
              value: 'Consider:',
            },
            {
              kind: 'formula',
              latex: 'y = 10x + 20',
            },
            {
              kind: 'list',
              items: ['Slope = 10', 'Intercept = 20'],
            },
            {
              kind: 'text',
              value: 'When $x = 0$:',
            },
            {
              kind: 'formula',
              latex: 'y = 10(0) + 20 = 20',
            },
            {
              kind: 'text',
              value:
                'Therefore, the line crosses the Y-axis at 20. In a student-performance example, an intercept of 20 means the model predicts 20 marks at zero study hours.',
            },
          ],
        },
        {
          type: 'note',
          title: 'Practical Context',
          text: 'However, this interpretation may not always be practically meaningful. It depends on the data and the context.',
        },
        {
          type: 'interactive',
          widget: 'intercept-calculator',
          title: 'Try It Yourself: Intercept Calculator',
          description:
            'Enter a slope m and one point (x, y) on the line to compute the y-intercept c = y − mx.',
        },
      ],
    },
    {
      id: '3-6-regression-equation',
      code: '3.6',
      title: '3.6 Understanding the Regression Equation',
      blocks: [
        {
          type: 'formula',
          latex: '\\boxed{\\hat{y} = \\beta_0 + \\beta_1 x}',
          label: 'Simple Linear Regression Equation',
        },
        {
          type: 'table',
          caption: 'Symbols in the Regression Equation',
          headers: ['Symbol', 'Meaning'],
          rows: [
            ['$\\hat{y}$', 'Predicted output'],
            ['$\\beta_0$', 'Intercept'],
            ['$\\beta_1$', 'Regression coefficient or slope'],
            ['$x$', 'Input feature'],
          ],
        },
        {
          type: 'example',
          title: 'Example: Predictions Using a Learned Equation',
          body: [
            {
              kind: 'text',
              value: 'Suppose:',
            },
            {
              kind: 'formula',
              latex: '\\hat{y} = 25 + 8x',
            },
            {
              kind: 'text',
              value: 'The model predicts:',
            },
            {
              kind: 'table',
              headers: ['Study hours', 'Predicted marks'],
              rows: [
                ['1', '33'],
                ['2', '41'],
                ['3', '49'],
                ['4', '57'],
                ['5', '65'],
              ],
            },
            {
              kind: 'text',
              value: 'The model adds 8 predicted marks for every additional study hour.',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'equation-calculator',
          title: 'Try It Yourself: Regression Equation Calculator',
          description:
            'Enter slope (β₁), intercept (β₀), and input value (x) to calculate the predicted output immediately.',
        },
      ],
    },
    {
      id: '3-7-residuals',
      code: '3.7',
      title: '3.7 Actual Values, Predicted Values and Residuals',
      blocks: [
        {
          type: 'paragraph',
          text: 'This is one of the most important concepts in Linear Regression. A model makes predictions, and these predictions may not exactly match the actual values.',
        },
        {
          type: 'definition',
          title: 'Residual',
          text: 'The difference between an actual value and its predicted value is called the residual.',
        },
        {
          type: 'formula',
          latex: 'e_i = y_i - \\hat{y}_i',
          label: 'Residual Formula',
        },
        {
          type: 'list',
          items: [
            '$e_i$ = residual',
            '$y_i$ = actual value',
            '$\\hat{y}_i$ = predicted value',
          ],
        },
        {
          type: 'example',
          title: 'Example: Computing Residuals',
          body: [
            {
              kind: 'table',
              headers: ['Actual marks', 'Predicted marks', 'Residual'],
              rows: [
                ['40', '42', '-2'],
                ['50', '48', '2'],
                ['60', '58', '2'],
                ['70', '72', '-2'],
              ],
            },
            {
              kind: 'text',
              value: 'For the first student:',
            },
            {
              kind: 'formula',
              latex: 'e = 40 - 42 = -2',
            },
            {
              kind: 'text',
              value: 'The model overestimated the marks by 2.',
            },
            {
              kind: 'text',
              value: 'For the second student:',
            },
            {
              kind: 'formula',
              latex: 'e = 50 - 48 = 2',
            },
            {
              kind: 'text',
              value: 'The model underestimated the marks by 2.',
            },
          ],
        },
        {
          type: 'remember',
          title: 'Remember: Interpreting Residual Signs',
          items: [
            'Positive residual: Actual value is greater than predicted value.',
            'Negative residual: Actual value is smaller than predicted value.',
            'Zero residual: Actual and predicted values are equal.',
          ],
        },
        {
          type: 'interactive',
          widget: 'residual-calculator',
          title: 'Try It Yourself: Residual Calculator',
          description:
            'Enter actual and predicted values to calculate the residual and see whether the model overestimated or underestimated.',
        },
      ],
    },
    {
      id: '3-8-best-fit-line',
      code: '3.8',
      title: '3.8 Understanding the Best-Fit Line',
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine plotting all the student data points on a graph. We want to draw a straight line that represents the overall trend of these points. But which line should we select? There may be many possible lines.',
        },
        {
          type: 'definition',
          title: 'Ordinary Least Squares (OLS)',
          text: 'The best-fit line is the line that minimizes the sum of squared residuals under the ordinary least squares method. This method is called Ordinary Least Squares (OLS).',
        },
        {
          type: 'formula',
          latex: '\\boxed{\\text{SSE} = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}',
          label: 'OLS Objective Function (SSE)',
        },
        {
          type: 'list',
          items: [
            'SSE = Sum of Squared Errors.',
            '$y_i$ = Actual value.',
            '$\\hat{y}_i$ = Predicted value.',
            '$n$ = Number of observations.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Why do we square the residuals?',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Positive and negative errors should not cancel each other.',
            'Larger errors receive greater penalties.',
            'Squared errors provide a mathematically convenient objective for optimization.',
          ],
        },
      ],
    },
    {
      id: '3-9-calculating-sse',
      code: '3.9',
      title: '3.9 Numerical Example: Calculating SSE',
      blocks: [
        {
          type: 'example',
          title: 'Numerical Example: Step-by-Step SSE',
          body: [
            {
              kind: 'text',
              value: 'Consider the following data:',
            },
            {
              kind: 'table',
              headers: ['Observation', 'Actual value', 'Predicted value'],
              rows: [
                ['1', '10', '12'],
                ['2', '20', '18'],
                ['3', '30', '28'],
              ],
            },
            {
              kind: 'text',
              value: 'First, calculate residuals using $e_i = y_i - \\hat{y}_i$:',
            },
            {
              kind: 'table',
              headers: [
                'Observation',
                'Actual',
                'Predicted',
                'Residual',
                'Squared residual',
              ],
              rows: [
                ['1', '10', '12', '-2', '4'],
                ['2', '20', '18', '2', '4'],
                ['3', '30', '28', '2', '4'],
              ],
            },
            {
              kind: 'text',
              value: 'Therefore:',
            },
            {
              kind: 'formula',
              latex: '\\text{SSE} = 4 + 4 + 4',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{SSE} = 12}',
            },
            {
              kind: 'text',
              value:
                'A lower SSE indicates a better fit for the same dataset and target scale, when comparing models with the same observations.',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'sse-mse-calculator',
          title: 'Try It Yourself: SSE and MSE Calculator',
          description:
            'Enter multiple actual and predicted values to view the full residual table, SSE, and MSE.',
        },
      ],
    },
    {
      id: '3-10-finding-best-fit-line',
      code: '3.10',
      title: '3.10 How Does Linear Regression Find the Best-Fit Line?',
      blocks: [
        {
          type: 'paragraph',
          text: 'For simple linear regression, the algorithm estimates the slope and intercept.',
        },
        {
          type: 'paragraph',
          text: 'The slope is calculated using:',
        },
        {
          type: 'formula',
          latex:
            '\\beta_1 = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}',
          label: 'OLS Slope Estimator',
        },
        {
          type: 'paragraph',
          text: 'The intercept is:',
        },
        {
          type: 'formula',
          latex: '\\beta_0 = \\bar{y} - \\beta_1 \\bar{x}',
          label: 'OLS Intercept Estimator',
        },
        {
          type: 'list',
          items: [
            '$\\bar{x}$ = Mean of the input values.',
            '$\\bar{y}$ = Mean of the output values.',
            '$n$ = Number of observations.',
          ],
        },
        {
          type: 'note',
          title: 'Validity Condition',
          text: 'These formulas produce the ordinary least squares estimates for simple linear regression when the denominator is non-zero.',
        },
      ],
    },
    {
      id: '3-11-numerical-example',
      code: '3.11',
      title: '3.11 Numerical Example: Finding the Regression Equation',
      blocks: [
        {
          type: 'example',
          title: 'Complete Worked Example: Finding β₀ and β₁',
          body: [
            {
              kind: 'text',
              value: 'Consider the following dataset:',
            },
            {
              kind: 'table',
              headers: ['X', 'Y'],
              rows: [
                ['1', '2'],
                ['2', '3'],
                ['3', '5'],
              ],
            },
            {
              kind: 'text',
              value: 'Step 1: Calculate the means.',
            },
            {
              kind: 'formula',
              latex: '\\bar{x} = \\frac{1 + 2 + 3}{3} = 2',
            },
            {
              kind: 'formula',
              latex: '\\bar{y} = \\frac{2 + 3 + 5}{3} = \\frac{10}{3}',
            },
            {
              kind: 'text',
              value: 'Step 2: Calculate the required values.',
            },
            {
              kind: 'table',
              headers: [
                'X',
                'Y',
                '$X - \\bar{X}$',
                '$Y - \\bar{Y}$',
                'Product',
                '$(X - \\bar{X})^2$',
              ],
              rows: [
                ['1', '2', '-1', '-1.3333', '1.3333', '1'],
                ['2', '3', '0', '-0.3333', '0', '0'],
                ['3', '5', '1', '1.6667', '1.6667', '1'],
                ['Total', '', '', '', '3', '2'],
              ],
            },
            {
              kind: 'text',
              value: 'Step 3: Calculate the slope.',
            },
            {
              kind: 'formula',
              latex: '\\beta_1 = \\frac{3}{2} = 1.5',
            },
            {
              kind: 'text',
              value: 'Step 4: Calculate the intercept.',
            },
            {
              kind: 'formula',
              latex: '\\beta_0 = \\bar{y} - \\beta_1 \\bar{x} = \\frac{10}{3} - (1.5)(2) = 3.3333 - 3 = 0.3333',
            },
            {
              kind: 'text',
              value: 'Step 5: Write the regression equation.',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\hat{y} = 0.3333 + 1.5x}',
            },
            {
              kind: 'text',
              value: 'Step 6: Predict the output when X = 4.',
            },
            {
              kind: 'formula',
              latex: '\\hat{y} = 0.3333 + 1.5(4) \\implies \\boxed{\\hat{y} = 6.3333}',
            },
            {
              kind: 'text',
              value: 'The predicted output is approximately 6.33.',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'regression-playground-link',
          title: 'Experiment in the Linear Regression Playground',
          description:
            'Test this dataset or enter your own Study Hours & Marks data in the main interactive playground.',
        },
      ],
    },
  ],
};
