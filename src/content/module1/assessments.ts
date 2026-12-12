import { MCQQuestion, Topic } from '../types';

const INCOMPLETE_SOURCE_REASON =
  'This section was listed in the module curriculum, but the supplied 34-page source document ended at Section 7.6 (page 34) before the Practice Exercises and Multiple-Choice Questions pages. In accordance with content integrity guidelines, missing questions and solutions are not fabricated and are marked as requiring completion from the remaining source pages.';

export const assessmentsTopic: Topic = {
  id: 'practice-exercises',
  number: '12',
  title: 'Practice Exercises',
  shortTitle: 'Practice Exercises',
  description:
    'Conceptual questions, numerical problems, Python exercises, mini projects, MCQs, and interactive learning activities.',
  isIncompleteSection: true,
  subtopics: [
    {
      id: 'exercises-conceptual',
      title: 'Conceptual Questions',
      blocks: [
        {
          type: 'incomplete',
          title: 'Conceptual Questions — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'exercises-numerical',
      title: 'Numerical Problems',
      blocks: [
        {
          type: 'incomplete',
          title: 'Numerical Problems — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'exercises-python',
      title: 'Python Programming Exercises',
      blocks: [
        {
          type: 'incomplete',
          title: 'Python Programming Exercises — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'exercises-mini-projects',
      title: 'Mini Projects',
      blocks: [
        {
          type: 'incomplete',
          title: 'Mini Projects — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'exercises-mcqs',
      title: 'Multiple-Choice Questions',
      blocks: [
        {
          type: 'incomplete',
          title: 'Multiple-Choice Questions — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'exercises-interactive',
      title: 'Interactive Learning Activities',
      blocks: [
        {
          type: 'paragraph',
          text: 'Practice concepts hands-on using the interactive tools built into this platform:',
        },
        {
          type: 'interactive',
          widget: 'regression-playground-link',
          title: 'Linear Regression Playground',
          description:
            'Edit datasets, compute OLS slope/intercept, inspect residuals, and evaluate SSE, MSE, MAE, RMSE, and R².',
        },
        {
          type: 'interactive',
          widget: 'gradient-descent-link',
          title: 'Explore Gradient Descent Simulator',
          description:
            'Experiment with learning rate α, iterations, and initial parameters to watch gradient descent converge or diverge.',
        },
        {
          type: 'interactive',
          widget: 'multiple-regression-link',
          title: 'Multiple Linear Regression Playground',
          description:
            'Predict house prices from area, bedrooms, and city distance using a numerically stable least-squares solver.',
        },
      ],
    },
  ],
};

// Source MCQs were not included in pages 1-34 of the provided PDF.
// Kept empty rather than fabricating unverified source MCQs.
export const MODULE1_MCQS: MCQQuestion[] = [];
