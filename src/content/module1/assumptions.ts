import { Topic } from '../types';

const INCOMPLETE_SOURCE_REASON =
  'This section was listed in the module curriculum, but the supplied 34-page source document ended at Section 7.6 (page 34). In accordance with content integrity guidelines, missing educational text is not fabricated and is marked as requiring completion from the remaining source pages.';

export const assumptionsTopic: Topic = {
  id: 'assumptions',
  number: '8',
  title: 'Assumptions of Linear Regression',
  shortTitle: 'Assumptions of Linear Regression',
  description:
    'Core statistical assumptions underlying Ordinary Least Squares Linear Regression (Linearity, Independence of Errors, Homoscedasticity, Normality of Errors, No Perfect Multicollinearity).',
  isIncompleteSection: true,
  subtopics: [
    {
      id: 'assumptions-linearity',
      title: 'Linearity',
      blocks: [
        {
          type: 'incomplete',
          title: 'Linearity — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'assumptions-independence',
      title: 'Independence of Errors',
      blocks: [
        {
          type: 'incomplete',
          title: 'Independence of Errors — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'assumptions-homoscedasticity',
      title: 'Homoscedasticity',
      blocks: [
        {
          type: 'incomplete',
          title: 'Homoscedasticity — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'assumptions-normality',
      title: 'Normality of Errors',
      blocks: [
        {
          type: 'incomplete',
          title: 'Normality of Errors — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'assumptions-multicollinearity',
      title: 'No Perfect Multicollinearity',
      blocks: [
        {
          type: 'incomplete',
          title: 'No Perfect Multicollinearity — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
  ],
};
