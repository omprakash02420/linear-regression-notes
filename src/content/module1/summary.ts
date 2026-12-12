import { Topic } from '../types';

const INCOMPLETE_SOURCE_REASON =
  'This section was listed in the module curriculum, but the supplied 34-page source document ended at Section 7.6 (page 34). In accordance with content integrity guidelines, missing educational text is not fabricated and is marked as requiring completion from the remaining source pages.';

export const summaryTopic: Topic = {
  id: 'summary',
  number: '11',
  title: 'Summary and Key Takeaways',
  shortTitle: 'Summary & Takeaways',
  description:
    'Revision summary and key exam takeaways for Module 1: Linear Regression in Machine Learning.',
  isIncompleteSection: true,
  subtopics: [
    {
      id: 'summary-overview',
      title: 'Summary and Key Takeaways',
      blocks: [
        {
          type: 'incomplete',
          title: 'Summary and Key Takeaways — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
  ],
};
