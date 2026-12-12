import { useCallback, useEffect, useState } from 'react';

const PROGRESS_STORAGE_KEY = 'ml-notes-learning-progress-v1';

export interface LearningProgressState {
  visitedTopics: string[];
  completedTopics: string[];
  playgroundActivities: string[];
  mcqsAttempted: number;
  lastQuizScore: number | null;
  lastQuizTotal: number | null;
}

const DEFAULT_PROGRESS: LearningProgressState = {
  visitedTopics: [],
  completedTopics: [],
  playgroundActivities: [],
  mcqsAttempted: 0,
  lastQuizScore: null,
  lastQuizTotal: null,
};

export function useProgress(totalTopicsCount: number) {
  const [progress, setProgress] = useState<LearningProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
        return {
          visitedTopics: Array.isArray(parsed.visitedTopics)
            ? parsed.visitedTopics
            : [],
          completedTopics: Array.isArray(parsed.completedTopics)
            ? parsed.completedTopics
            : [],
          playgroundActivities: Array.isArray(parsed.playgroundActivities)
            ? parsed.playgroundActivities
            : [],
          mcqsAttempted:
            typeof parsed.mcqsAttempted === 'number' ? parsed.mcqsAttempted : 0,
          lastQuizScore:
            typeof parsed.lastQuizScore === 'number'
              ? parsed.lastQuizScore
              : null,
          lastQuizTotal:
            typeof parsed.lastQuizTotal === 'number'
              ? parsed.lastQuizTotal
              : null,
        };
      }
    } catch {
      // Fallback to default
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage failures
    }
  }, [progress]);

  const markTopicVisited = useCallback((topicId: string) => {
    setProgress((prev) => {
      if (prev.visitedTopics.includes(topicId)) return prev;
      return {
        ...prev,
        visitedTopics: [...prev.visitedTopics, topicId],
      };
    });
  }, []);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      const completedTopics = exists
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId];
      return {
        ...prev,
        completedTopics,
      };
    });
  }, []);

  const markPlaygroundAttempted = useCallback((activityId: string) => {
    setProgress((prev) => {
      if (prev.playgroundActivities.includes(activityId)) return prev;
      return {
        ...prev,
        playgroundActivities: [...prev.playgroundActivities, activityId],
      };
    });
  }, []);

  const recordQuizAttempt = useCallback(
    (attemptedCount: number, score: number | null, total: number | null) => {
      setProgress((prev) => ({
        ...prev,
        mcqsAttempted: Math.max(prev.mcqsAttempted, attemptedCount),
        lastQuizScore: score,
        lastQuizTotal: total,
      }));
    },
    [],
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const completionPercent =
    totalTopicsCount > 0
      ? Math.round((progress.completedTopics.length / totalTopicsCount) * 100)
      : 0;

  return {
    progress,
    completionPercent,
    markTopicVisited,
    toggleTopicCompleted,
    markPlaygroundAttempted,
    recordQuizAttempt,
    resetProgress,
  };
}
