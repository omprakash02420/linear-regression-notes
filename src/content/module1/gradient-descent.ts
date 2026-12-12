import { Topic } from '../types';

export const gradientDescentTopic: Topic = {
  id: 'gradient-descent',
  number: '5',
  title: '5. Gradient Descent Algorithm',
  shortTitle: 'Gradient Descent Algorithm',
  description:
    'Understand how iterative optimization minimizes the MSE cost function using learning rate, partial derivatives, and Batch, Stochastic, or Mini-Batch updates.',
  subtopics: [
    {
      id: '5-1-what-is-gradient-descent',
      code: '5.1',
      title: '5.1 What is Gradient Descent?',
      blocks: [
        {
          type: 'definition',
          title: 'Gradient Descent',
          text: 'Gradient Descent is an optimization algorithm used to minimize a cost function. In Linear Regression, it can be used to find the values of the model parameters that minimize prediction error.',
        },
        {
          type: 'example',
          title: 'Intuition: Walking Down a Foggy Hill',
          body: [
            {
              kind: 'text',
              value:
                'Imagine standing on a hill covered with fog. Your goal is to reach the lowest point in the valley. You cannot see the entire landscape, but you can feel which direction slopes downwards. You take a small step downhill, check the direction again, and repeat the process. Eventually, you may reach a low point. This is the basic intuition behind Gradient Descent.',
            },
            {
              kind: 'list',
              items: [
                'The hill represents the cost function.',
                'The position represents the model parameters.',
                'The height represents the cost.',
                'Each step updates the parameters to reduce the cost.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: '5-2-why-gradient-descent',
      code: '5.2',
      title: '5.2 Why Do We Need Gradient Descent?',
      blocks: [
        {
          type: 'paragraph',
          text: 'For simple linear regression, the slope and intercept can be calculated directly using mathematical formulas.',
        },
        {
          type: 'paragraph',
          text: 'However, for more complex models and large-scale machine learning problems, direct analytical solutions may be inconvenient or computationally expensive.',
        },
        {
          type: 'paragraph',
          text: 'Gradient Descent provides an iterative approach to finding parameter values that reduce the cost.',
        },
      ],
    },
    {
      id: '5-3-basic-steps',
      code: '5.3',
      title: '5.3 Basic Steps of Gradient Descent',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Initialize model parameters.',
            'Calculate predictions.',
            'Calculate the cost function.',
            'Calculate the gradients of the cost function with respect to the parameters.',
            'Update the parameters in the direction that reduces the cost.',
            'Repeat until a stopping condition is reached.',
          ],
        },
      ],
    },
    {
      id: '5-4-learning-rate',
      code: '5.4',
      title: '5.4 Learning Rate',
      blocks: [
        {
          type: 'definition',
          title: 'Learning Rate (α)',
          text: 'The learning rate determines the size of each parameter update.',
        },
        {
          type: 'formula',
          latex: '\\alpha',
          label: 'Learning Rate Symbol',
        },
        {
          type: 'paragraph',
          text: 'Consider the following situations:',
        },
        {
          type: 'note',
          title: 'Very small learning rate',
          items: [
            'Parameters change very slowly.',
            'Training may take many iterations.',
            'The cost may decrease slowly.',
          ],
        },
        {
          type: 'warning',
          title: 'Very large learning rate',
          items: [
            'Parameters may jump over the minimum.',
            'The cost may oscillate.',
            'Training may become unstable or diverge.',
          ],
        },
        {
          type: 'remember',
          title: 'Appropriate learning rate',
          items: [
            'The cost generally decreases steadily.',
            'The model can reach a good solution efficiently.',
          ],
        },
      ],
    },
    {
      id: '5-5-update-equation',
      code: '5.5',
      title: '5.5 Gradient Descent Update Equation',
      blocks: [
        {
          type: 'paragraph',
          text: 'For a parameter $\\theta$, the general update rule is:',
        },
        {
          type: 'formula',
          latex:
            '\\boxed{\\theta_{\\text{new}} = \\theta_{\\text{old}} - \\alpha \\frac{\\partial J}{\\partial \\theta}}',
          label: 'General Gradient Descent Update Rule',
        },
        {
          type: 'list',
          items: [
            '$\\theta$ = Model parameter.',
            '$\\alpha$ = Learning rate.',
            '$J$ = Cost function.',
            '$\\frac{\\partial J}{\\partial \\theta}$ = Gradient of the cost function with respect to the parameter.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The negative sign indicates that the parameter is updated in the opposite direction of the gradient.',
        },
      ],
    },
    {
      id: '5-6-gd-in-linear-regression',
      code: '5.6',
      title: '5.6 Gradient Descent in Linear Regression',
      blocks: [
        {
          type: 'paragraph',
          text: 'For simple linear regression:',
        },
        {
          type: 'formula',
          latex: '\\hat{y} = \\beta_0 + \\beta_1 x',
        },
        {
          type: 'paragraph',
          text: 'Using the MSE cost function:',
        },
        {
          type: 'formula',
          latex:
            'J(\\beta_0, \\beta_1) = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\beta_0 - \\beta_1 x_i)^2',
          label: 'MSE Cost Function',
        },
        {
          type: 'paragraph',
          text: 'The gradients are:',
        },
        {
          type: 'formula',
          latex:
            '\\frac{\\partial J}{\\partial \\beta_0} = -\\frac{2}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)',
        },
        {
          type: 'formula',
          latex:
            '\\frac{\\partial J}{\\partial \\beta_1} = -\\frac{2}{n} \\sum_{i=1}^{n} x_i (y_i - \\hat{y}_i)',
        },
        {
          type: 'paragraph',
          text: 'The update rules are:',
        },
        {
          type: 'formula',
          latex:
            '\\beta_0 := \\beta_0 - \\alpha \\frac{\\partial J}{\\partial \\beta_0}',
        },
        {
          type: 'formula',
          latex:
            '\\beta_1 := \\beta_1 - \\alpha \\frac{\\partial J}{\\partial \\beta_1}',
        },
        {
          type: 'paragraph',
          text: 'Both parameters are updated repeatedly to reduce the cost.',
        },
        {
          type: 'interactive',
          widget: 'gradient-descent-link',
          title: 'Interactive Simulator: Explore Gradient Descent',
          description:
            'Watch β₀ and β₁ update iteration-by-iteration and compare very small, suitable, and excessively large learning rates.',
        },
      ],
    },
    {
      id: '5-7-types-of-gradient-descent',
      code: '5.7',
      title: '5.7 Types of Gradient Descent',
      blocks: [
        {
          type: 'paragraph',
          text: 'There are three commonly discussed approaches.',
        },
        {
          type: 'paragraph',
          text: '1. Batch Gradient Descent:',
        },
        {
          type: 'list',
          items: [
            'Uses the entire training dataset to calculate each gradient.',
            'Updates the parameters after processing all training examples.',
            'Produces a stable gradient direction for a fixed dataset.',
            'Can be expensive for very large datasets.',
          ],
        },
        {
          type: 'paragraph',
          text: '2. Stochastic Gradient Descent (SGD):',
        },
        {
          type: 'list',
          items: [
            'Uses one training observation at a time to calculate each gradient.',
            'Updates parameters after each observation.',
            'Can make rapid progress.',
            'Updates may fluctuate because each observation provides only a noisy estimate of the overall gradient.',
          ],
        },
        {
          type: 'paragraph',
          text: '3. Mini-Batch Gradient Descent:',
        },
        {
          type: 'list',
          items: [
            'Uses a small group of training observations for each update.',
            'Combines aspects of batch and stochastic gradient descent.',
            'Is commonly used in modern machine learning and deep learning.',
          ],
        },
        {
          type: 'table',
          caption: 'Comparison of Gradient Descent Variants',
          headers: ['Type', 'Data used per update', 'Main characteristic'],
          rows: [
            ['Batch', 'Entire dataset', 'Stable updates'],
            ['Stochastic', 'One observation', 'Frequent, noisy updates'],
            ['Mini-batch', 'Small batch', 'Balance between stability and efficiency'],
          ],
        },
      ],
    },
    {
      id: '5-8-epoch-and-iteration',
      code: '5.8',
      title: '5.8 Epoch and Iteration',
      blocks: [
        {
          type: 'paragraph',
          text: 'These two terms are frequently used during model training.',
        },
        {
          type: 'definition',
          title: 'Epoch vs Iteration',
          text: 'Epoch: One complete pass through the training dataset. Iteration: One parameter update.',
        },
        {
          type: 'paragraph',
          text: 'For Batch Gradient Descent, one iteration generally processes the entire training dataset. For Mini-Batch Gradient Descent, one epoch usually contains multiple iterations.',
        },
        {
          type: 'example',
          title: 'Example: Iterations per Epoch',
          body: [
            {
              kind: 'text',
              value:
                'Suppose we have 1,000 training observations and use a batch size of 100.',
            },
            {
              kind: 'formula',
              latex: '\\text{Iterations per epoch} = \\frac{1000}{100} = 10',
            },
            {
              kind: 'text',
              value:
                'Therefore, one epoch involves 10 mini-batch updates, assuming the dataset is divided into batches of 100.',
            },
          ],
        },
      ],
    },
    {
      id: '5-9-stopping-conditions',
      code: '5.9',
      title: '5.9 When Does Gradient Descent Stop?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Gradient Descent may stop when:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'A maximum number of iterations is reached.',
            'The change in cost becomes very small.',
            'The gradient becomes sufficiently small.',
            'The improvement in model performance becomes negligible.',
          ],
        },
        {
          type: 'note',
          title: 'Global Minimum and Convexity',
          text: 'An important point: Gradient Descent does not automatically guarantee that every problem will reach a global minimum. Its behaviour depends on the cost function, learning rate, initialization and other factors. For ordinary least squares Linear Regression, the cost function is convex, so a global minimum exists. With suitable optimization settings, Gradient Descent can converge to that minimum.',
        },
      ],
    },
  ],
};
