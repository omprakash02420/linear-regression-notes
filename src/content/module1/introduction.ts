import { Topic } from '../types';

export const introductionTopic: Topic = {
  id: 'introduction',
  number: '1',
  title: '1. Introduction to Linear Regression',
  shortTitle: 'Introduction to Linear Regression',
  description:
    'Understand what Linear Regression is, how supervised learning works with features and targets, and where regression fits in real-world ML problems.',
  subtopics: [
    {
      id: '1-1-what-is-linear-regression',
      code: '1.1',
      title: '1.1 What is Linear Regression?',
      blocks: [
        {
          type: 'definition',
          title: 'Definition: Linear Regression',
          text: 'Linear Regression is a supervised machine learning algorithm used to predict a continuous numerical value based on one or more input variables.',
        },
        {
          type: 'paragraph',
          text: 'In simple words, it learns how an output value changes when one or more input values change.',
        },
        {
          type: 'paragraph',
          text: 'Consider these examples:',
        },
        {
          type: 'list',
          items: [
            "Predicting a student's examination marks based on study hours.",
            'Predicting a house price based on its area.',
            'Predicting monthly electricity consumption based on the number of appliances.',
            "Predicting a vehicle's resale value based on its age and mileage.",
            "Predicting a company's sales based on advertising expenditure.",
          ],
        },
        {
          type: 'paragraph',
          text: 'In each example, we provide historical data to the algorithm. The algorithm studies the relationship between the input and output variables and develops a mathematical equation.',
        },
        {
          type: 'paragraph',
          text: 'It then uses this equation to predict values for new data.',
        },
      ],
    },
    {
      id: '1-2-real-life-example',
      code: '1.2',
      title: '1.2 A Real-Life Example: Predicting Examination Marks',
      blocks: [
        {
          type: 'example',
          title: 'Real-Life Example: Study Hours vs Examination Marks',
          body: [
            {
              kind: 'text',
              value:
                'Suppose a teacher observes the following relationship between the number of hours students study and the marks they obtain.',
            },
            {
              kind: 'table',
              headers: ['Student', 'Study hours', 'Marks obtained'],
              rows: [
                ['A', '1', '35'],
                ['B', '2', '40'],
                ['C', '3', '50'],
                ['D', '4', '55'],
                ['E', '5', '65'],
                ['F', '6', '70'],
              ],
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'What do you observe?',
        },
        {
          type: 'paragraph',
          text: 'Generally, students who study for more hours obtain higher marks.',
        },
        {
          type: 'paragraph',
          text: 'The relationship is not perfectly consistent. For example, studying for one additional hour does not always increase marks by exactly the same amount.',
        },
        {
          type: 'paragraph',
          text: 'However, there is an overall increasing trend. Linear Regression attempts to identify this trend mathematically.',
        },
        {
          type: 'paragraph',
          text: 'Once the relationship is learned, we can estimate the marks of a student who studies for 7 hours.',
        },
        {
          type: 'note',
          title: 'Important',
          text: 'The prediction is an estimate based on the observed relationship. It is not a guarantee that every student studying for 7 hours will obtain the same marks.',
        },
      ],
    },
    {
      id: '1-3-why-called-linear-regression',
      code: '1.3',
      title: '1.3 Why is it called Linear Regression?',
      blocks: [
        {
          type: 'paragraph',
          text: 'The word Linear refers to a straight-line relationship.',
        },
        {
          type: 'paragraph',
          text: 'The word Regression refers to the statistical process of estimating the relationship between variables and predicting a numerical outcome.',
        },
        {
          type: 'paragraph',
          text: 'For a simple relationship, we represent the relationship using a straight-line equation:',
        },
        {
          type: 'formula',
          latex: 'y = mx + c',
          label: 'Straight-Line Equation',
        },
        {
          type: 'list',
          items: [
            '$y$ = predicted output',
            '$x$ = input variable',
            '$m$ = slope of the line',
            '$c$ = intercept on the y-axis',
          ],
        },
        {
          type: 'paragraph',
          text: 'For Machine Learning, the same equation is commonly written as:',
        },
        {
          type: 'formula',
          latex: '\\hat{y} = \\beta_0 + \\beta_1 x',
          label: 'Machine Learning Notation',
        },
        {
          type: 'list',
          items: [
            '$\\hat{y}$ = predicted value',
            '$\\beta_0$ = intercept',
            '$\\beta_1$ = coefficient or slope',
            '$x$ = input feature',
          ],
        },
        {
          type: 'paragraph',
          text: 'The algorithm learns the values of $\\beta_0$ and $\\beta_1$ from the training data.',
        },
      ],
    },
    {
      id: '1-4-supervised-learning',
      code: '1.4',
      title: '1.4 Supervised Learning and Linear Regression',
      blocks: [
        {
          type: 'paragraph',
          text: 'Linear Regression belongs to the category of supervised learning.',
        },
        {
          type: 'paragraph',
          text: 'In supervised learning, the algorithm is trained using labelled data. Labelled data means that the dataset contains both:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Input values (features).',
            'Correct output values (target).',
          ],
        },
        {
          type: 'table',
          caption: 'Example of Labelled Dataset',
          headers: ['Study hours (Input)', 'Marks (Known output)'],
          rows: [
            ['1', '35'],
            ['2', '40'],
            ['3', '50'],
            ['4', '55'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The algorithm receives both study hours and marks during training. It learns the relationship between them.',
        },
        {
          type: 'paragraph',
          text: 'Later, when we provide only the study hours of a new student, the trained model predicts the marks.',
        },
        {
          type: 'remember',
          title: 'Remember: Training, Testing, and Prediction Data',
          items: [
            'Training data: Contains input features and known output values.',
            'Testing data: Contains input features and known output values used to evaluate the model.',
            'Prediction data: Contains new input values for which the output is not yet known.',
          ],
        },
      ],
    },
    {
      id: '1-5-features-and-target',
      code: '1.5',
      title: '1.5 Features and Target Variables',
      blocks: [
        {
          type: 'definition',
          title: 'Features and Target Variable',
          text: 'In Machine Learning, the input variables are called features, and the output variable that we want to predict is called the target variable.',
        },
        {
          type: 'example',
          title: 'Example: House Price Prediction',
          body: [
            {
              kind: 'table',
              headers: [
                'House area (sq. ft.)',
                'Bedrooms',
                'Distance from city (km)',
                'House price',
              ],
              rows: [
                ['900', '2', '8', '₹35 lakh'],
                ['1200', '3', '5', '₹48 lakh'],
                ['1500', '3', '4', '₹60 lakh'],
                ['1800', '4', '3', '₹75 lakh'],
              ],
            },
            {
              kind: 'text',
              value: 'Features:',
            },
            {
              kind: 'list',
              items: [
                'House area',
                'Number of bedrooms',
                'Distance from city',
              ],
            },
            {
              kind: 'text',
              value: 'Target:',
            },
            {
              kind: 'list',
              items: ['House price'],
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'The objective is to learn how these features influence the house price.',
        },
      ],
    },
    {
      id: '1-6-regression-vs-classification',
      code: '1.6',
      title: '1.6 Regression vs Classification',
      blocks: [
        {
          type: 'paragraph',
          text: 'Regression and Classification are two important types of supervised learning. Although both use labelled training data, they solve different problems.',
        },
        {
          type: 'table',
          headers: ['Basis', 'Regression', 'Classification'],
          rows: [
            [
              'Purpose',
              'Predict numerical values',
              'Predict categories or classes',
            ],
            ['Output', 'Continuous value', 'Discrete class'],
            [
              'Example',
              'Predict house price',
              'Predict whether a house is affordable or expensive',
            ],
            [
              'Another example',
              'Predict temperature',
              'Predict whether an email is spam',
            ],
            [
              'Common algorithms',
              'Linear Regression, Decision Tree Regression',
              'Logistic Regression, Decision Tree Classifier, SVM',
            ],
          ],
        },
        {
          type: 'remember',
          title: 'Easy way to remember',
          items: [
            'If the answer is a number such as ₹45 lakh, 78.5 kg or 92 marks, it may be a regression problem.',
            'If the answer is a category such as Yes/No, Spam/Not Spam or Pass/Fail, it is generally a classification problem.',
            'Note that classification algorithms may internally calculate numerical scores or probabilities, but their final output is a class.',
          ],
        },
      ],
    },
    {
      id: '1-7-applications',
      code: '1.7',
      title: '1.7 Applications of Linear Regression',
      blocks: [
        {
          type: 'paragraph',
          text: 'Linear Regression is widely used in different domains.',
        },
        {
          type: 'table',
          headers: ['Domain', 'Application', 'Input features', 'Predicted output'],
          rows: [
            [
              'Education',
              'Student performance prediction',
              'Study hours, attendance',
              'Marks',
            ],
            [
              'Real estate',
              'House price prediction',
              'Area, bedrooms, location-related variables',
              'House price',
            ],
            [
              'Business',
              'Sales forecasting',
              'Advertising expenditure, past sales',
              'Sales revenue',
            ],
            [
              'Agriculture',
              'Crop yield estimation',
              'Rainfall, fertilizer quantity',
              'Crop yield',
            ],
            [
              'Energy',
              'Electricity demand estimation',
              'Temperature, previous demand',
              'Energy consumption',
            ],
            [
              'Transportation',
              'Fuel consumption prediction',
              'Vehicle weight, engine capacity',
              'Fuel consumption',
            ],
            [
              'Finance',
              'Revenue estimation',
              'Business expenditure, historical revenue',
              'Revenue',
            ],
          ],
        },
      ],
    },
    {
      id: '1-8-advantages-limitations',
      code: '1.8',
      title: '1.8 Advantages and Limitations',
      blocks: [
        {
          type: 'paragraph',
          text: 'Advantages:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Easy to understand and implement.',
            'Computationally efficient for many small and medium-sized problems.',
            'Provides interpretable coefficients.',
            'Useful as a baseline model for regression problems.',
            'Helps identify relationships between input variables and the target.',
            'Supports both simple and multiple regression.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Limitations:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'It assumes a linear relationship between the predictors and the expected target value.',
            'It can be affected by outliers.',
            'Highly correlated input features can make coefficient interpretation difficult.',
            'It may perform poorly when the actual relationship is strongly nonlinear.',
            'Extrapolating far beyond the training data can produce unreliable predictions.',
          ],
        },
      ],
    },
  ],
};
