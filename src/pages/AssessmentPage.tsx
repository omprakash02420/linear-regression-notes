import React, { useState } from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControlLabel,
  LinearProgress,
  Radio,
  RadioGroup,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import { MCQQuestion } from '../content/types';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface AssessmentPageProps {
  mcqs: MCQQuestion[];
  onNavigateHome: () => void;
  onOpenPlayground: (tab?: number) => void;
  onOpenExercisesNotes: () => void;
  onRecordQuiz: (attempted: number, score: number | null, total: number | null) => void;
}

type QuizMode = 'practice' | 'test';

export const AssessmentPage: React.FC<AssessmentPageProps> = ({
  mcqs,
  onNavigateHome,
  onOpenPlayground,
  onOpenExercisesNotes,
  onRecordQuiz,
}) => {
  const [mode, setMode] = useState<QuizMode>('practice');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedQuestionIds, setSubmittedQuestionIds] = useState<
    Record<string, boolean>
  >({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  const total = mcqs.length;
  const currentQ = total > 0 ? mcqs[currentIdx] : null;
  const attemptedCount = Object.keys(answers).length;

  const computeScore = () => {
    let score = 0;
    for (const q of mcqs) {
      if (answers[q.id] === q.correctIndex) {
        score += 1;
      }
    }
    return score;
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers({});
    setSubmittedQuestionIds({});
    setTestSubmitted(false);
  };

  const handleSubmitPracticeQuestion = () => {
    if (!currentQ || answers[currentQ.id] === undefined) return;
    setSubmittedQuestionIds((prev) => ({ ...prev, [currentQ.id]: true }));
    onRecordQuiz(attemptedCount, null, total);
  };

  const handleSubmitFullTest = () => {
    setTestSubmitted(true);
    const score = computeScore();
    onRecordQuiz(attemptedCount, score, total);
  };

  return (
    <Box maxWidth={860}>
      <Breadcrumbs
        items={[
          { label: 'Dashboard', onClick: onNavigateHome },
          { label: 'Assessment & Practice Centre' },
        ]}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h1" gutterBottom>
            Assessment & Practice Centre
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Practice Mode (immediate feedback) and Test Mode (score & answer key
            revealed after submission).
          </Typography>
        </Box>

        <ToggleButtonGroup
          size="small"
          exclusive
          value={mode}
          onChange={(_, val) => {
            if (val) {
              setMode(val);
              handleRestart();
            }
          }}
        >
          <ToggleButton value="practice">Practice Mode</ToggleButton>
          <ToggleButton value="test">Test Mode</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {total === 0 ? (
        <Stack spacing={2.5}>
          <Alert severity="warning" variant="outlined">
            <AlertTitle>
              Source MCQs and Practice Exercises Require Completion
            </AlertTitle>
            The supplied 34-page Module 1 document ends on page 34 during
            Section 7.6 (Adjusted R-squared), before the Practice Exercises,
            Numerical Problems, Python Programming Exercises, and
            Multiple-Choice Questions sections. To maintain content accuracy,
            unverified MCQs have not been fabricated. Once the remaining source
            pages are provided, they can be loaded directly into this interactive
            quiz engine.
          </Alert>

          <Card>
            <CardContent>
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <QuizOutlinedIcon color="primary" />
                <Typography variant="h6" fontWeight={600}>
                  Available Interactive Assessment Activities
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" mb={2}>
                While the written MCQ bank awaits the remaining source pages,
                you can practice Linear Regression calculations and optimization
                hands-on using the interactive tools:
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1.5}>
                <Button
                  variant="contained"
                  startIcon={<ScienceOutlinedIcon />}
                  onClick={() => onOpenPlayground(0)}
                >
                  Linear Regression Playground
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => onOpenPlayground(1)}
                >
                  Explore Gradient Descent
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => onOpenPlayground(3)}
                >
                  Math Concept Calculators
                </Button>
                <Button
                  variant="text"
                  startIcon={<MenuBookOutlinedIcon />}
                  onClick={onOpenExercisesNotes}
                >
                  View Practice Exercises Section
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      ) : (
        currentQ && (
          <Card>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Chip
                  size="small"
                  color="primary"
                  label={`Question ${currentIdx + 1} of ${total}`}
                />
                <Typography variant="caption" color="text.secondary">
                  Mode: {mode === 'practice' ? 'Practice' : 'Test'}
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={((currentIdx + 1) / total) * 100}
                sx={{ mb: 2.5, height: 6, borderRadius: 3 }}
              />

              <Typography variant="h6" fontWeight={600} mb={2}>
                {currentQ.question}
              </Typography>

              <RadioGroup
                value={
                  answers[currentQ.id] !== undefined
                    ? String(answers[currentQ.id])
                    : ''
                }
                onChange={(e) => {
                  if (mode === 'test' && testSubmitted) return;
                  if (
                    mode === 'practice' &&
                    submittedQuestionIds[currentQ.id]
                  ) {
                    return;
                  }
                  setAnswers((prev) => ({
                    ...prev,
                    [currentQ.id]: Number(e.target.value),
                  }));
                }}
              >
                {currentQ.options.map((opt, idx) => (
                  <FormControlLabel
                    key={idx}
                    value={String(idx)}
                    control={<Radio />}
                    label={opt}
                    sx={{ mb: 0.5 }}
                  />
                ))}
              </RadioGroup>

              {mode === 'practice' && submittedQuestionIds[currentQ.id] && (
                <Alert
                  severity={
                    answers[currentQ.id] === currentQ.correctIndex
                      ? 'success'
                      : 'error'
                  }
                  sx={{ mt: 2 }}
                >
                  <AlertTitle>
                    {answers[currentQ.id] === currentQ.correctIndex
                      ? 'Correct!'
                      : `Incorrect — Correct Answer: ${currentQ.options[currentQ.correctIndex]}`}
                  </AlertTitle>
                  {currentQ.explanation}
                </Alert>
              )}

              {mode === 'test' && testSubmitted && (
                <Alert
                  severity={
                    answers[currentQ.id] === currentQ.correctIndex
                      ? 'success'
                      : 'error'
                  }
                  sx={{ mt: 2 }}
                >
                  <AlertTitle>
                    Final Score: {computeScore()} / {total}
                  </AlertTitle>
                  Correct Answer: {currentQ.options[currentQ.correctIndex]} —{' '}
                  {currentQ.explanation}
                </Alert>
              )}

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={1}
                mt={3}
              >
                <Button
                  variant="outlined"
                  startIcon={<ArrowBackIcon />}
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => i - 1)}
                >
                  Previous
                </Button>

                <Stack direction="row" spacing={1}>
                  {mode === 'practice' && !submittedQuestionIds[currentQ.id] && (
                    <Button
                      variant="contained"
                      disabled={answers[currentQ.id] === undefined}
                      onClick={handleSubmitPracticeQuestion}
                    >
                      Submit Answer
                    </Button>
                  )}

                  {mode === 'test' && !testSubmitted && (
                    <Button
                      variant="contained"
                      color="secondary"
                      disabled={attemptedCount === 0}
                      onClick={handleSubmitFullTest}
                    >
                      Submit Test
                    </Button>
                  )}

                  <Button
                    variant="text"
                    startIcon={<RestartAltIcon />}
                    onClick={handleRestart}
                  >
                    Restart Quiz
                  </Button>
                </Stack>

                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon />}
                  disabled={currentIdx >= total - 1}
                  onClick={() => setCurrentIdx((i) => i + 1)}
                >
                  Next
                </Button>
              </Stack>
            </CardContent>
          </Card>
        )
      )}
    </Box>
  );
};
