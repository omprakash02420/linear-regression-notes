import React from 'react';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid2 as Grid,
  Stack,
  Typography,
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ScienceIcon from '@mui/icons-material/Science';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CodeIcon from '@mui/icons-material/Code';
import QuizIcon from '@mui/icons-material/Quiz';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingOutlinedIcon from '@mui/icons-material/PendingOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Topic } from '../content/types';
import { LearningProgressState } from '../hooks/useProgress';
import { ProgressTracker } from '../components/ProgressTracker';

interface DashboardProps {
  topics: Topic[];
  progress: LearningProgressState;
  completionPercent: number;
  onSelectTopic: (topicId: string) => void;
  onOpenPlayground: (tab?: number) => void;
  onOpenPythonHub: () => void;
  onOpenAssessment: () => void;
  onResetProgress: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  topics,
  progress,
  completionPercent,
  onSelectTopic,
  onOpenPlayground,
  onOpenPythonHub,
  onOpenAssessment,
  onResetProgress,
}) => {
  const nextTopic =
    topics.find((t) => !progress.completedTopics.includes(t.id)) ?? topics[0];

  return (
    <Box>
      {/* Hero Banner */}
      <Card
        sx={{
          mb: 3,
          p: { xs: 2, sm: 3 },
          borderLeft: '5px solid',
          borderLeftColor: 'primary.main',
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <Box>
            <Chip
              size="small"
              color="primary"
              label="B.Tech CSE & CSE (Data Science)"
              sx={{ mb: 1 }}
            />
            <Typography variant="h1" gutterBottom>
              Module 1: Linear Regression in Machine Learning
            </Typography>
            <Typography variant="body1" color="text.secondary" maxWidth={760}>
              An interactive digital learning workspace combining structured
              lecture notes, KaTeX mathematical derivations, live OLS and
              Gradient Descent experiments, Python Scikit-learn workflows, and
              self-assessment tools.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} flexShrink={0}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => onSelectTopic(nextTopic.id)}
            >
              {progress.visitedTopics.length > 0
                ? 'Continue Learning'
                : 'Start Module 1'}
            </Button>
          </Stack>
        </Stack>
      </Card>

      {/* Progress & Quick Launch */}
      <Grid container spacing={2.5} mb={4}>
        <Grid size={{ xs: 12, lg: 5 }}>
          <ProgressTracker
            progress={progress}
            completionPercent={completionPercent}
            totalTopics={topics.length}
            onResetProgress={onResetProgress}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          <Grid container spacing={2} height="100%">
            <Grid size={{ xs: 12, sm: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea
                  onClick={() => onOpenPlayground(0)}
                  sx={{ height: '100%', p: 2 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                    <ScienceIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>
                      Linear Regression Playground
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Edit Study Hours & Marks data, plot the OLS best-fit line,
                    predict new values, and inspect error metrics live.
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea
                  onClick={() => onOpenPlayground(1)}
                  sx={{ height: '100%', p: 2 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                    <TrendingUpIcon color="secondary" />
                    <Typography variant="subtitle1" fontWeight={600}>
                      Explore Gradient Descent
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Experiment with learning rate α, iterations, and step-by-step
                    parameter updates on the MSE cost curve.
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea
                  onClick={onOpenPythonHub}
                  sx={{ height: '100%', p: 2 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                    <CodeIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>
                      Python Code Environment
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Step-by-step NumPy, Pandas, Matplotlib & Scikit-learn code
                    with copyable examples and explanations.
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea
                  onClick={onOpenAssessment}
                  sx={{ height: '100%', p: 2 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={1}>
                    <QuizIcon color="secondary" />
                    <Typography variant="subtitle1" fontWeight={600}>
                      Assessment & Exercises
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Practice Mode & Test Mode quiz engine, exercises, and
                    interactive learning activities.
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Curriculum Overview */}
      <Stack direction="row" spacing={1} alignItems="center" mb={2}>
        <MenuBookIcon color="primary" />
        <Typography variant="h2">Module 1 Curriculum</Typography>
      </Stack>

      <Grid container spacing={2}>
        {topics.map((topic) => {
          const isCompleted = progress.completedTopics.includes(topic.id);
          const isVisited = progress.visitedTopics.includes(topic.id);

          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={topic.id}>
              <Card
                sx={{
                  height: '100%',
                  borderColor: isCompleted ? 'success.main' : undefined,
                }}
              >
                <CardActionArea
                  onClick={() => onSelectTopic(topic.id)}
                  sx={{ height: '100%', p: 0.5, alignItems: 'flex-start' }}
                >
                  <CardContent>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={1}
                    >
                      <Chip
                        size="small"
                        label={`Topic ${topic.number}`}
                        color="primary"
                        variant="outlined"
                      />
                      {isCompleted ? (
                        <Chip
                          size="small"
                          icon={<CheckCircleIcon />}
                          label="Completed"
                          color="success"
                        />
                      ) : topic.isIncompleteSection ? (
                        <Chip
                          size="small"
                          icon={<PendingOutlinedIcon />}
                          label="Requires Completion"
                          color="warning"
                          variant="outlined"
                        />
                      ) : isVisited ? (
                        <Chip size="small" label="In Progress" variant="outlined" />
                      ) : null}
                    </Stack>

                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      {topic.shortTitle}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={1.5}>
                      {topic.description}
                    </Typography>
                    <Typography variant="caption" color="primary" fontWeight={600}>
                      {topic.subtopics.length} subtopics →
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};
