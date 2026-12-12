import { Topic } from '../types';

export const typesTopic: Topic = {
  id: 'types',
  number: '2',
  title: '2. Types of Linear Regression',
  shortTitle: 'Types of Linear Regression',
  description:
    'Explore Simple Linear Regression with one feature and Multiple Linear Regression with two or more features, plus a side-by-side comparison.',
  subtopics: [
    {
      id: '2-1-simple-linear-regression',
      code: '2.1',
      title: '2.1 Simple Linear Regression',
      blocks: [
        {
          type: 'definition',
          title: 'Simple Linear Regression',
          text: 'Simple Linear Regression uses one independent variable to predict one dependent variable.',
        },
        {
          type: 'paragraph',
          text: 'For example, predicting examination marks using only the number of study hours.',
        },
        {
          type: 'paragraph',
          text: 'The mathematical equation is:',
        },
        {
          type: 'formula',
          latex: '\\hat{y} = \\beta_0 + \\beta_1 x',
          label: 'Simple Linear Regression Model',
        },
        {
          type: 'list',
          items: [
            '$\\hat{y}$ = predicted marks',
            '$x$ = study hours',
            '$\\beta_0$ = intercept',
            '$\\beta_1$ = slope',
          ],
        },
        {
          type: 'example',
          title: 'Example 1: Predicting Examination Marks',
          body: [
            {
              kind: 'text',
              value: 'Suppose the algorithm learns the following equation:',
            },
            {
              kind: 'formula',
              latex: '\\hat{y} = 30 + 7x',
            },
            {
              kind: 'text',
              value: 'If a student studies for 5 hours:',
            },
            {
              kind: 'formula',
              latex: '\\hat{y} = 30 + 7(5)',
            },
            {
              kind: 'formula',
              latex: '\\hat{y} = 30 + 35',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\hat{y} = 65}',
            },
            {
              kind: 'text',
              value: 'The predicted marks are 65.',
            },
            {
              kind: 'list',
              items: ['Intercept = 30', 'Slope = 7'],
            },
            {
              kind: 'text',
              value:
                'The slope indicates that the predicted marks increase by 7 for every additional study hour, according to this fitted model.',
            },
          ],
        },
        {
          type: 'example',
          title: 'Example 2: Delivery Charges Based on Distance',
          body: [
            {
              kind: 'text',
              value:
                'Suppose a delivery company predicts delivery charges based on distance.',
            },
            {
              kind: 'formula',
              latex: '\\text{Delivery Charge} = 20 + 5(\\text{Distance})',
            },
            {
              kind: 'text',
              value: 'For a delivery distance of 10 km:',
            },
            {
              kind: 'formula',
              latex: '20 + 5(10) = ₹70',
            },
            {
              kind: 'text',
              value: 'The predicted delivery charge is ₹70.',
            },
          ],
        },
      ],
    },
    {
      id: '2-2-multiple-linear-regression',
      code: '2.2',
      title: '2.2 Multiple Linear Regression',
      blocks: [
        {
          type: 'definition',
          title: 'Multiple Linear Regression',
          text: 'Multiple Linear Regression uses two or more independent variables to predict a dependent variable.',
        },
        {
          type: 'paragraph',
          text: 'For example, house price may depend on:',
        },
        {
          type: 'list',
          items: [
            'Area of the house.',
            'Number of bedrooms.',
            'Age of the building.',
            'Distance from the city centre.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The general equation is:',
        },
        {
          type: 'formula',
          latex:
            '\\hat{y} = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\cdots + \\beta_n x_n',
          label: 'Multiple Linear Regression Model',
        },
        {
          type: 'list',
          items: [
            '$\\hat{y}$ = predicted output',
            '$\\beta_0$ = intercept',
            '$x_1, x_2, \\dots, x_n$ = input features',
            '$\\beta_1, \\beta_2, \\dots, \\beta_n$ = coefficients',
          ],
        },
        {
          type: 'example',
          title: 'Example: House-Price Prediction Model',
          body: [
            {
              kind: 'text',
              value: 'Suppose a house-price prediction model is:',
            },
            {
              kind: 'formula',
              latex: '\\text{Price} = 10 + 0.04A + 5B - 0.5D',
            },
            {
              kind: 'list',
              items: [
                'Price is measured in lakh rupees.',
                '$A$ = house area in square feet.',
                '$B$ = number of bedrooms.',
                '$D$ = distance from the city centre in kilometres.',
              ],
            },
            {
              kind: 'text',
              value: 'Consider a house with:',
            },
            {
              kind: 'list',
              items: [
                'Area = 1000 sq. ft.',
                'Bedrooms = 3.',
                'Distance = 5 km.',
              ],
            },
            {
              kind: 'text',
              value: 'Substituting:',
            },
            {
              kind: 'formula',
              latex: '\\text{Price} = 10 + 0.04(1000) + 5(3) - 0.5(5)',
            },
            {
              kind: 'formula',
              latex: '= 10 + 40 + 15 - 2.5',
            },
            {
              kind: 'formula',
              latex: '\\boxed{\\text{Price} = ₹62.5\\text{ lakh}}',
            },
            {
              kind: 'text',
              value: 'The model predicts a house price of ₹62.5 lakh.',
            },
          ],
        },
        {
          type: 'note',
          title: 'Important interpretation',
          text: 'The coefficient of area is 0.04. Holding the other features constant, an increase of one square foot is associated with an increase of 0.04 lakh rupees in the predicted price.',
        },
        {
          type: 'interactive',
          widget: 'multiple-regression-link',
          title: 'Try Multiple Linear Regression Interactive Playground',
          description:
            'Experiment with house area, bedrooms, and city distance in the interactive Multiple Linear Regression Playground.',
        },
      ],
    },
    {
      id: '2-3-simple-vs-multiple',
      code: '2.3',
      title: '2.3 Simple vs Multiple Linear Regression',
      blocks: [
        {
          type: 'table',
          headers: [
            'Basis',
            'Simple Linear Regression',
            'Multiple Linear Regression',
          ],
          rows: [
            ['Number of input features', 'One', 'Two or more'],
            [
              'Equation',
              '$\\hat{y} = \\beta_0 + \\beta_1 x$',
              '$\\hat{y} = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_n x_n$',
            ],
            [
              'Example',
              'Marks based on study hours',
              'Marks based on study hours, attendance and previous marks',
            ],
            [
              'Visualization',
              'A straight line in 2D',
              'A plane for two features; a higher-dimensional relationship for more features',
            ],
            ['Complexity', 'Relatively simple', 'Relatively more complex'],
          ],
        },
      ],
    },
  ],
};
