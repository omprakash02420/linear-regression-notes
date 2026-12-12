import React from 'react';
import { Box, Button, Divider, Stack } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Topic } from '../content/types';

interface TopicNavigationProps {
  prevTopic: Topic | null;
  nextTopic: Topic | null;
  isCompleted: boolean;
  onSelectTopic: (topicId: string) => void;
  onToggleComplete: () => void;
}

export const TopicNavigation: React.FC<TopicNavigationProps> = ({
  prevTopic,
  nextTopic,
  isCompleted,
  onSelectTopic,
  onToggleComplete,
}) => {
  return (
    <Box mt={5}>
      <Divider sx={{ mb: 3 }} />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={2}
      >
        <Box>
          {prevTopic && (
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => onSelectTopic(prevTopic.id)}
              fullWidth
            >
              {prevTopic.shortTitle}
            </Button>
          )}
        </Box>

        <Button
          variant={isCompleted ? 'contained' : 'outlined'}
          color={isCompleted ? 'success' : 'primary'}
          startIcon={
            isCompleted ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />
          }
          onClick={onToggleComplete}
        >
          {isCompleted ? 'Completed' : 'Mark as Completed'}
        </Button>

        <Box>
          {nextTopic && (
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => onSelectTopic(nextTopic.id)}
              fullWidth
            >
              {nextTopic.shortTitle}
            </Button>
          )}
        </Box>
      </Stack>
    </Box>
  );
};
