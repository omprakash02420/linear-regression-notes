import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { LearningProgressState } from '../hooks/useProgress';

interface ProgressTrackerProps {
  progress: LearningProgressState;
  completionPercent: number;
  totalTopics: number;
  onResetProgress: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  progress,
  completionPercent,
  totalTopics,
  onResetProgress,
}) => {
  return (
    <Card>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
          mb={1.5}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <CheckCircleOutlineIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>
              Learning Progress
            </Typography>
          </Stack>
          <Button
            size="small"
            color="error"
            variant="text"
            startIcon={<RestartAltIcon />}
            onClick={onResetProgress}
          >
            Reset Progress
          </Button>
        </Stack>

        <Stack direction="row" justifyContent="space-between" mb={0.75}>
          <Typography variant="body2" color="text.secondary">
            Module 1 Completion ({progress.completedTopics.length} / {totalTopics}{' '}
            topics)
          </Typography>
          <Typography variant="body2" fontWeight={700} color="primary">
            {completionPercent}%
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={completionPercent}
          sx={{ height: 8, borderRadius: 4, mb: 2 }}
        />

        <Stack direction="row" flexWrap="wrap" gap={1}>
          <Chip
            size="small"
            variant="outlined"
            label={`Topics Visited: ${progress.visitedTopics.length}/${totalTopics}`}
          />
          <Chip
            size="small"
            variant="outlined"
            label={`Playground Activities: ${progress.playgroundActivities.length}`}
          />
          <Chip
            size="small"
            variant="outlined"
            label={`MCQs Attempted: ${progress.mcqsAttempted}`}
          />
          {progress.lastQuizScore !== null && progress.lastQuizTotal !== null && (
            <Chip
              size="small"
              color="primary"
              variant="outlined"
              label={`Last Quiz: ${progress.lastQuizScore}/${progress.lastQuizTotal}`}
            />
          )}
        </Stack>
        <Box mt={1}>
          <Typography variant="caption" color="text.secondary">
            Progress is saved automatically in your browser (localStorage). No
            login required.
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
