import { Topic } from '../types';

const INCOMPLETE_SOURCE_REASON =
  'This section was listed in the module curriculum, but the supplied 34-page source document ended at Section 7.6 (page 34). In accordance with content integrity guidelines, missing educational text is not fabricated and is marked as requiring completion from the remaining source pages. Meanwhile, you can experiment directly with the Student Marks dataset in the Linear Regression Playground.';

export const caseStudyTopic: Topic = {
  id: 'case-study',
  number: '10',
  title: 'Practical Case Study',
  shortTitle: 'Practical Case Study',
  description:
    'End-to-end Student Marks Prediction case study from dataset creation to training, prediction, evaluation, and interpretation.',
  isIncompleteSection: true,
  subtopics: [
    {
      id: 'case-study-student-marks',
      title: 'Student Marks Prediction',
      blocks: [
        {
          type: 'incomplete',
          title: 'Student Marks Prediction — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'case-study-dataset-creation',
      title: 'Dataset Creation',
      blocks: [
        {
          type: 'incomplete',
          title: 'Dataset Creation — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'case-study-model-training',
      title: 'Model Training',
      blocks: [
        {
          type: 'incomplete',
          title: 'Model Training — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'case-study-prediction',
      title: 'Prediction',
      blocks: [
        {
          type: 'incomplete',
          title: 'Prediction — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'case-study-evaluation',
      title: 'Evaluation',
      blocks: [
        {
          type: 'incomplete',
          title: 'Evaluation — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
      ],
    },
    {
      id: 'case-study-interpretation',
      title: 'Interpretation',
      blocks: [
        {
          type: 'incomplete',
          title: 'Interpretation — Requires Completion',
          reason: INCOMPLETE_SOURCE_REASON,
        },
        {
          type: 'interactive',
          widget: 'regression-playground-link',
          title: 'Open Student Marks Dataset in Playground',
          description:
            'Explore the 10-observation Study Hours & Marks dataset interactively with OLS calculations, scatter plot, residuals, and error metrics.',
        },
      ],
    },
  ],
};
