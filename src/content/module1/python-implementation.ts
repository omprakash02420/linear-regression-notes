import { Topic } from '../types';

export const pythonImplementationTopic: Topic = {
  id: 'python-implementation',
  number: '6',
  title: '6. Implementing Linear Regression Using Python',
  shortTitle: 'Python Implementation',
  description:
    'Step-by-step Python workflow using NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn — from dataset creation to model training, evaluation, and prediction.',
  subtopics: [
    {
      id: '6-1-installing-libraries',
      code: '6.1',
      title: '6.1 Installing the Required Libraries',
      blocks: [
        {
          type: 'paragraph',
          text: 'Now comes the fun part! We have understood the mathematical concepts. Let us implement Linear Regression using Python. We will use the following libraries:',
        },
        {
          type: 'table',
          headers: ['Library', 'Purpose'],
          rows: [
            ['NumPy', 'Numerical calculations'],
            ['Pandas', 'Dataset handling'],
            ['Matplotlib', 'Data visualization'],
            ['Seaborn', 'Statistical visualization'],
            ['Scikit-learn', 'Machine Learning implementation'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Open the terminal or command prompt and execute:',
        },
        {
          type: 'code',
          title: 'Install Required Python Libraries',
          language: 'bash',
          code: 'pip install numpy pandas matplotlib seaborn scikit-learn',
        },
      ],
    },
    {
      id: '6-2-importing-libraries',
      code: '6.2',
      title: '6.2 Importing Libraries',
      blocks: [
        {
          type: 'code',
          title: 'Import Data Science and Scikit-learn Modules',
          language: 'python',
          code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score`,
          explanation: [
            'numpy supports numerical operations.',
            'pandas helps create and manipulate datasets.',
            'matplotlib.pyplot creates graphs.',
            'seaborn provides statistical visualizations.',
            'train_test_split divides data into training and testing sets.',
            'LinearRegression implements the regression algorithm.',
            'The metric functions evaluate prediction performance.',
          ],
        },
      ],
    },
    {
      id: '6-3-creating-dataset',
      code: '6.3',
      title: '6.3 Creating a Dataset',
      blocks: [
        {
          type: 'paragraph',
          text: 'Instead of downloading a dataset, let us create a small dataset ourselves.',
        },
        {
          type: 'code',
          title: 'Create Study Hours and Marks DataFrame',
          language: 'python',
          code: `data = {
    'Study_Hours': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'Marks': [35, 40, 50, 55, 65, 70, 75, 80, 85, 95]
}

df = pd.DataFrame(data)

print(df)`,
          expectedOutput: `   Study_Hours  Marks
0            1     35
1            2     40
2            3     50
3            4     55
4            5     65
5            6     70
6            7     75
7            8     80
8            9     85
9           10     95`,
        },
      ],
    },
    {
      id: '6-4-understanding-dataset',
      code: '6.4',
      title: '6.4 Understanding the Dataset',
      blocks: [
        {
          type: 'paragraph',
          text: 'Before training the model, inspect the dataset.',
        },
        {
          type: 'code',
          title: 'Inspecting Dataset Shape, Types, and Summary Statistics',
          language: 'python',
          code: `print(df.head())
print(df.info())
print(df.describe())`,
          explanation: [
            'head() displays the first five rows by default.',
            'info() displays column names, data types and non-null counts.',
            'describe() displays summary statistics such as mean, standard deviation, minimum and maximum.',
          ],
        },
        {
          type: 'note',
          title: 'Why is this important?',
          text: 'Because a machine learning model is only as useful as the data supplied to it. We should understand the dataset before applying an algorithm.',
        },
      ],
    },
    {
      id: '6-5-visualizing-dataset',
      code: '6.5',
      title: '6.5 Visualizing the Dataset',
      blocks: [
        {
          type: 'paragraph',
          text: 'Let us create a scatter plot.',
        },
        {
          type: 'code',
          title: 'Plot Study Hours vs Marks Scatter Plot',
          language: 'python',
          code: `plt.scatter(df['Study_Hours'], df['Marks'])

plt.xlabel('Study Hours')
plt.ylabel('Marks')
plt.title('Study Hours vs Marks')

plt.show()`,
          explanation: [
            'The graph displays study hours on the X-axis and marks on the Y-axis.',
            'We can observe a generally positive relationship.',
          ],
        },
      ],
    },
    {
      id: '6-6-separating-features-target',
      code: '6.6',
      title: '6.6 Separating Features and Target',
      blocks: [
        {
          type: 'paragraph',
          text: 'Now we need to separate the input and output variables.',
        },
        {
          type: 'code',
          title: 'Split DataFrame into Feature Matrix X and Target Vector y',
          language: 'python',
          code: `X = df[['Study_Hours']]
y = df['Marks']`,
          explanation: [
            'X contains the input feature.',
            'y contains the target variable.',
            "Notice the use of double square brackets in df[['Study_Hours']]. This keeps X as a two-dimensional DataFrame, which is the expected format for Scikit-learn model input.",
          ],
        },
      ],
    },
    {
      id: '6-7-train-test-split',
      code: '6.7',
      title: '6.7 Splitting Training and Testing Data',
      blocks: [
        {
          type: 'paragraph',
          text: 'We should not evaluate a model only on the data used to train it. Instead, we divide the dataset into training and testing sets.',
        },
        {
          type: 'code',
          title: 'Split Dataset into 80% Training and 20% Testing Sets',
          language: 'python',
          code: `X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`,
          explanation: [
            'X_train: Training input features.',
            'X_test: Testing input features.',
            'y_train: Actual training outputs.',
            'y_test: Actual testing outputs.',
            'test_size=0.2: Uses 20% of the observations for testing (80% for training).',
            'random_state=42: Makes the random split reproducible.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The exact observations assigned to each set depend on the random split.',
        },
      ],
    },
    {
      id: '6-8-creating-model',
      code: '6.8',
      title: '6.8 Creating the Linear Regression Model',
      blocks: [
        {
          type: 'code',
          title: 'Instantiate Scikit-learn LinearRegression Model',
          language: 'python',
          code: `model = LinearRegression()`,
          explanation: [
            'This creates a Linear Regression model object.',
            'At this point, the model has not yet learned the relationship from our dataset.',
          ],
        },
      ],
    },
    {
      id: '6-9-training-model',
      code: '6.9',
      title: '6.9 Training the Model',
      blocks: [
        {
          type: 'code',
          title: 'Fit Model to Training Data',
          language: 'python',
          code: `model.fit(X_train, y_train)`,
          explanation: [
            'The fit() method trains the model.',
            'It learns the intercept and coefficient from the training data using ordinary least squares.',
          ],
        },
      ],
    },
    {
      id: '6-10-displaying-coefficients',
      code: '6.10',
      title: '6.10 Displaying the Model Coefficients',
      blocks: [
        {
          type: 'code',
          title: 'Inspect Learned Intercept and Coefficient',
          language: 'python',
          code: `print("Intercept:", model.intercept_)
print("Coefficient:", model.coef_)`,
          explanation: [
            'model.intercept_ gives the estimated intercept.',
            'model.coef_ gives the estimated coefficient for each input feature.',
          ],
        },
        {
          type: 'paragraph',
          text: 'For a single-feature model, the learned equation is:',
        },
        {
          type: 'formula',
          latex: '\\hat{y} = \\text{Intercept} + \\text{Coefficient} \\times x',
        },
        {
          type: 'paragraph',
          text: 'The exact values depend on the training observations selected.',
        },
      ],
    },
    {
      id: '6-11-making-predictions',
      code: '6.11',
      title: '6.11 Making Predictions',
      blocks: [
        {
          type: 'paragraph',
          text: 'Now let us predict marks for the testing data.',
        },
        {
          type: 'code',
          title: 'Generate Predictions on Test Features',
          language: 'python',
          code: `y_pred = model.predict(X_test)

print("Actual Values:")
print(y_test.values)

print("Predicted Values:")
print(y_pred)`,
          explanation: [
            'The model uses the learned regression equation to calculate predicted marks.',
            'The actual and predicted values can then be compared.',
          ],
        },
      ],
    },
    {
      id: '6-12-visualizing-regression-line',
      code: '6.12',
      title: '6.12 Visualizing the Regression Line',
      blocks: [
        {
          type: 'code',
          title: 'Overlay Fitted Regression Line on Scatter Plot',
          language: 'python',
          code: `plt.scatter(X, y, color='blue', label='Actual Data')

plt.plot(
    X,
    model.predict(X),
    color='red',
    label='Regression Line'
)

plt.xlabel('Study Hours')
plt.ylabel('Marks')
plt.title('Linear Regression')

plt.legend()
plt.show()`,
          explanation: [
            'Blue points represent actual observations.',
            'The red line represents the fitted regression relationship.',
            'The line shows the predictions generated by the trained model.',
          ],
        },
      ],
    },
    {
      id: '6-13-predicting-new-values',
      code: '6.13',
      title: '6.13 Predicting Marks for a New Student',
      blocks: [
        {
          type: 'paragraph',
          text: 'Suppose a new student studies for 7.5 hours.',
        },
        {
          type: 'code',
          title: 'Predict Marks for 7.5 Study Hours',
          language: 'python',
          code: `new_student = pd.DataFrame({
    'Study_Hours': [7.5]
})

predicted_marks = model.predict(new_student)

print("Predicted Marks:", predicted_marks[0])`,
          explanation: [
            'The model predicts the marks using the learned relationship.',
            'This is the main purpose of a trained regression model: making predictions for new observations.',
          ],
        },
      ],
    },
    {
      id: '6-14-complete-python-program',
      code: '6.14',
      title: '6.14 Complete Python Program',
      blocks: [
        {
          type: 'note',
          title: 'Copyable Python Code',
          text: 'Copy and run this complete end-to-end program in your local Python environment, Jupyter Notebook, or Google Colab. Note: Python code is not executed inside this browser.',
        },
        {
          type: 'code',
          title: 'Complete Linear Regression Python Program (Steps 1–9)',
          language: 'python',
          isCompleteProgram: true,
          code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score

# Step 1: Create dataset
data = {
    'Study_Hours': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'Marks': [35, 40, 50, 55, 65, 70, 75, 80, 85, 95]
}

df = pd.DataFrame(data)

# Step 2: Separate features and target
X = df[['Study_Hours']]
y = df['Marks']

# Step 3: Split the dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Step 4: Create the model
model = LinearRegression()

# Step 5: Train the model
model.fit(X_train, y_train)

# Step 6: Display model parameters
print("Intercept:", model.intercept_)
print("Coefficient:", model.coef_)

# Step 7: Predict testing data
y_pred = model.predict(X_test)

print("Actual Values:", y_test.values)
print("Predicted Values:", y_pred)

# Step 8: Evaluate the model
print("MAE:", mean_absolute_error(y_test, y_pred))
print("MSE:", mean_squared_error(y_test, y_pred))
print("RMSE:", np.sqrt(mean_squared_error(y_test, y_pred)))
print("R2 Score:", r2_score(y_test, y_pred))

# Step 9: Visualize the regression line
plt.scatter(X, y, label='Actual Data')

plt.plot(
    X,
    model.predict(X),
    color='red',
    label='Regression Line'
)

plt.xlabel('Study Hours')
plt.ylabel('Marks')
plt.title('Student Marks Prediction')

plt.legend()
plt.show()`,
          explanation: [
            'Steps 1–2 construct the DataFrame and split features (X) from target (y).',
            'Step 3 reserves 20% of the data for unbiased evaluation with random_state=42.',
            'Steps 4–6 instantiate and fit LinearRegression, then print the learned intercept and slope.',
            'Steps 7–8 predict on X_test and compute MAE, MSE, RMSE, and R².',
            'Step 9 plots the original scatter points alongside the fitted red regression line.',
          ],
        },
      ],
    },
  ],
};
