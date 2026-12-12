import { Topic } from '../types';

export const costFunctionTopic: Topic = {
  id: 'cost-function',
  number: '4',
  title: '4. Cost Function in Linear Regression',
  shortTitle: 'Cost Function',
  description:
    'Learn how cost functions measure prediction error, how Mean Squared Error (MSE) is calculated, and how SSE compares with MSE.',
  subtopics: [
    {
      id: '4-1-what-is-cost-function',
      code: '4.1',
      title: '4.1 What is a Cost Function?',
      blocks: [
        {
          type: 'definition',
          title: 'Cost Function',
          text: 'A cost function measures how far the predictions of a machine learning model are from the actual values. In simple words, it tells us how much the model is making mistakes.',
        },
        {
          type: 'example',
          title: 'Comparing Two Models',
          body: [
            {
              kind: 'text',
              value: 'Suppose two models predict examination marks:',
            },
            {
              kind: 'table',
              headers: ['Student', 'Actual marks', 'Model A', 'Model B'],
              rows: [
                ['A', '50', '48', '40'],
                ['B', '60', '62', '58'],
                ['C', '70', '69', '72'],
              ],
            },
            {
              kind: 'text',
              value:
                'Model A appears to make smaller errors overall. A cost function allows us to measure this difference mathematically.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'The objective of training a regression model is to find suitable parameter values that minimize the selected cost function.',
        },
      ],
    },
    {
      id: '4-2-mean-squared-error',
      code: '4.2',
      title: '4.2 Mean Squared Error (MSE)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Mean Squared Error is one of the most commonly used cost functions for Linear Regression.',
        },
        {
          type: 'formula',
          latex: '\\boxed{\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}',
          label: 'Mean Squared Error Formula',
        },
        {
          type: 'list',
          items: [
            '$n$ = Number of observations.',
            '$y_i$ = Actual value.',
            '$\\hat{y}_i$ = Predicted value.',
          ],
        },
        {
          type: 'paragraph',
          text: 'MSE is calculated by:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Finding the difference between actual and predicted values.',
            'Squaring each difference.',
            'Adding all squared differences.',
            'Dividing the total by the number of observations.',
          ],
        },
      ],
    },
    {
      id: '4-3-mse-numerical-example',
      code: '4.3',
      title: '4.3 Numerical Example: MSE Calculation',
      blocks: [
        {
          type: 'example',
          title: 'Worked Example: Computing MSE',
          body: [
            {
              kind: 'text',
              value: 'Consider:',
            },
            {
              kind: 'table',
              headers: ['Student', 'Actual marks', 'Predicted marks'],
              rows: [
                ['A', '50', '48'],
                ['B', '60', '62'],
                ['C', '70', '69'],
              ],
            },
            {
              kind: 'text',
              value: 'Calculate the squared errors:',
            },
            {
              kind: 'table',
              headers: [
                'Student',
                'Actual',
                'Predicted',
                'Error',
                'Squared error',
              ],
              rows: [
                ['A', '50', '48', '2', '4'],
                ['B', '60', '62', '-2', '4'],
                ['C', '70', '69', '1', '1'],
              ],
            },
            {
              kind: 'formula',
              latex: '\\text{MSE} = \\frac{4 + 4 + 1}{3} = \\frac{9}{3}',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{MSE} = 3}',
            },
            {
              kind: 'text',
              value: 'The mean squared error is 3 marks squared.',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'sse-mse-calculator',
          title: 'Try It Yourself: Interactive SSE & MSE Calculator',
          description:
            'Modify actual and predicted values to observe how errors square and affect SSE and MSE.',
        },
      ],
    },
    {
      id: '4-4-importance-of-mse',
      code: '4.4',
      title: '4.4 Why is MSE Important?',
      blocks: [
        {
          type: 'paragraph',
          text: 'MSE is important because:',
        },
        {
          type: 'list',
          items: [
            'It provides a numerical measure of prediction error.',
            'It penalizes larger errors more heavily due to squaring.',
            'It is differentiable, making it useful for gradient-based optimization.',
            'It is commonly used to train regression models.',
          ],
        },
        {
          type: 'warning',
          title: 'Sensitivity to Outliers',
          text: 'However, MSE is sensitive to outliers because large errors become even larger after squaring.',
        },
      ],
    },
    {
      id: '4-5-sse-vs-mse',
      code: '4.5',
      title: '4.5 SSE vs MSE',
      blocks: [
        {
          type: 'table',
          headers: ['Basis', 'SSE', 'MSE'],
          rows: [
            ['Full form', 'Sum of Squared Errors', 'Mean Squared Error'],
            [
              'Formula',
              '$\\sum(y_i - \\hat{y}_i)^2$',
              '$\\frac{1}{n}\\sum(y_i - \\hat{y}_i)^2$',
            ],
            [
              'Operation',
              'Sum of squared errors',
              'Average of squared errors',
            ],
            [
              'Depends on number of observations',
              'Yes',
              'Divided by number of observations',
            ],
            [
              'Use',
              'Least squares objective',
              'Average squared prediction error',
            ],
          ],
        },
        {
          type: 'remember',
          title: 'Key Relationship',
          items: [
            'For a fixed dataset, minimizing SSE and minimizing MSE produce the same parameter estimates because MSE is SSE divided by a constant, n.',
          ],
        },
      ],
    },
  ],
};
