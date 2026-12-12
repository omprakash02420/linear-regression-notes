import { Topic } from '../types';

const INCOMPLETE_SOURCE_REASON =
  'This section was listed in the module curriculum, but the supplied 34-page source document ended at Section 7.6 (page 34). In accordance with content integrity guidelines, missing educational text is not fabricated and is marked as requiring completion from the remaining source pages.';

export const limitationsTopic: Topic = {
  id: 'limitations',
  number: '9',
  title: 'Limitations and Practical Considerations',
  shortTitle: 'Limitations & Considerations',
  description:
    'Practical caveats when applying Linear Regression in real-world datasets: outliers, multicollinearity, extrapolation, and nonlinear relationships.',
  isIncompleteSection: true,
  subtopics: [
    {
      id: 'limitations-outliers',
      title: 'Sensitivity to Outliers',
      blocks: [
        {
          type: 'incomplete',
          title: 'Sensitivity to Outliers — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'limitations-multicollinearity',
      title: 'Multicollinearity',
      blocks: [
        {
          type: 'incomplete',
          title: 'Multicollinearity — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'limitations-extrapolation',
      title: 'Extrapolation',
      blocks: [
        {
          type: 'incomplete',
          title: 'Extrapolation — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'limitations-nonlinear',
      title: 'Nonlinear Relationships',
      blocks: [
        {
          type: 'incomplete',
          title: 'Nonlinear Relationships — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
  ],
};
