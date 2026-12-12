import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CssBaseline,
  Snackbar,
  ThemeProvider,
  useMediaQuery,
} from '@mui/material';
import { MODULE_1_TOPICS, MODULE1_MCQS } from './content/module1';
import { buildAppTheme } from './theme/theme';
import { useThemeMode } from './hooks/useThemeMode';
import { useProgress } from './hooks/useProgress';
import { useSearch } from './hooks/useSearch';
import { SearchResult } from './utils/search';
import { Header } from './components/Header';
import { ActivePage, Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { ModulePage } from './pages/ModulePage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { PythonHubPage } from './pages/PythonHubPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  const { mode, toggleTheme } = useThemeMode();
  const theme = useMemo(() => buildAppTheme(mode), [mode]);
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));

  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [activeTopicId, setActiveTopicId] = useState<string>(
    MODULE_1_TOPICS[0].id,
  );
  const [activeSubtopicId, setActiveSubtopicId] = useState<string | null>(null);
  const [playgroundTab, setPlaygroundTab] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [desktopOpen, setDesktopOpen] = useState<boolean>(true);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    introduction: true,
  });
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const {
    progress,
    completionPercent,
    markTopicVisited,
    toggleTopicCompleted,
    markPlaygroundAttempted,
    recordQuizAttempt,
    resetProgress,
  } = useProgress(MODULE_1_TOPICS.length);

  const {
    universalQuery,
    setUniversalQuery,
    universalResults,
    sidebarQuery,
    setSidebarQuery,
    filteredSidebarTopics,
  } = useSearch(MODULE_1_TOPICS, MODULE1_MCQS);

  const activeTopic = useMemo(
    () => MODULE_1_TOPICS.find((t) => t.id === activeTopicId) ?? null,
    [activeTopicId],
  );

  // Sync URL hash for shareable/bookmarkable navigation
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === 'dashboard') {
        setActivePage('dashboard');
        return;
      }
      if (hash === 'playground') {
        setActivePage('playground');
        return;
      }
      if (hash === 'python') {
        setActivePage('python');
        return;
      }
      if (hash === 'assessment') {
        setActivePage('assessment');
        return;
      }
      if (hash.startsWith('topic/')) {
        const [, tId, sId] = hash.split('/');
        const found = MODULE_1_TOPICS.find((t) => t.id === tId);
        if (found) {
          setActiveTopicId(found.id);
          setActiveSubtopicId(sId || null);
          setExpandedGroups((prev) => ({ ...prev, [found.id]: true }));
          setActivePage('module');
          markTopicVisited(found.id);
        } else {
          setActivePage('not-found');
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [markTopicVisited]);

  const handleToggleSidebar = useCallback(() => {
    if (isDesktop) {
      setDesktopOpen((prev) => !prev);
    } else {
      setMobileOpen((prev) => !prev);
    }
  }, [isDesktop]);

  const handleToggleGroup = useCallback((topicId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  }, []);

  const navigateToPage = useCallback((page: ActivePage) => {
    setActivePage(page);
    if (page === 'dashboard') window.location.hash = 'dashboard';
    if (page === 'playground') window.location.hash = 'playground';
    if (page === 'python') window.location.hash = 'python';
    if (page === 'assessment') window.location.hash = 'assessment';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToTopic = useCallback(
    (topicId: string, subtopicId?: string) => {
      const target = MODULE_1_TOPICS.find((t) => t.id === topicId);
      if (!target) {
        setActivePage('not-found');
        return;
      }
      setActiveTopicId(topicId);
      setActiveSubtopicId(subtopicId ?? null);
      setActivePage('module');
      setExpandedGroups((prev) => ({ ...prev, [topicId]: true }));
      markTopicVisited(topicId);
      window.location.hash = subtopicId
        ? `topic/${topicId}/${subtopicId}`
        : `topic/${topicId}`;
    },
    [markTopicVisited],
  );

  const handleOpenPlayground = useCallback(
    (tab = 0) => {
      setPlaygroundTab(tab);
      navigateToPage('playground');
    },
    [navigateToPage],
  );

  const handleSelectSearchResult = useCallback(
    (result: SearchResult) => {
      navigateToTopic(result.topicId, result.subtopicId);
    },
    [navigateToTopic],
  );

  const handleToggleComplete = useCallback(
    (topicId: string) => {
      const wasCompleted = progress.completedTopics.includes(topicId);
      toggleTopicCompleted(topicId);
      setSnackbar(
        wasCompleted
          ? 'Topic marked as incomplete.'
          : 'Topic marked as completed!',
      );
    },
    [progress.completedTopics, toggleTopicCompleted],
  );

  const handleResetProgress = useCallback(() => {
    resetProgress();
    setSnackbar('Learning progress has been reset.');
  }, [resetProgress]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}
      >
        <Header
          mode={mode}
          onToggleTheme={toggleTheme}
          onToggleSidebar={handleToggleSidebar}
          onNavigateHome={() => navigateToPage('dashboard')}
          onNavigatePlayground={() => handleOpenPlayground(0)}
          onNavigateAssessment={() => navigateToPage('assessment')}
          completionPercent={completionPercent}
          universalQuery={universalQuery}
          onUniversalQueryChange={setUniversalQuery}
          universalResults={universalResults}
          onSelectSearchResult={handleSelectSearchResult}
        />

        <Box sx={{ display: 'flex', flexGrow: 1 }}>
          <Sidebar
            topics={filteredSidebarTopics}
            allTopicsCount={MODULE_1_TOPICS.length}
            activePage={activePage}
            activeTopicId={activeTopicId}
            activeSubtopicId={activeSubtopicId}
            completedTopics={progress.completedTopics}
            expandedGroups={expandedGroups}
            onToggleGroup={handleToggleGroup}
            sidebarQuery={sidebarQuery}
            onSidebarQueryChange={setSidebarQuery}
            onSelectPage={navigateToPage}
            onSelectTopic={navigateToTopic}
            mobileOpen={mobileOpen}
            desktopOpen={desktopOpen}
            isDesktop={isDesktop}
            onCloseMobile={() => setMobileOpen(false)}
          />

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              minWidth: 0,
              px: { xs: 2, sm: 3, md: 4 },
              py: { xs: 2.5, md: 3.5 },
              transition: theme.transitions.create('margin', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
            }}
          >
            {activePage === 'dashboard' && (
              <Dashboard
                topics={MODULE_1_TOPICS}
                progress={progress}
                completionPercent={completionPercent}
                onSelectTopic={(id) => navigateToTopic(id)}
                onOpenPlayground={handleOpenPlayground}
                onOpenPythonHub={() => navigateToPage('python')}
                onOpenAssessment={() => navigateToPage('assessment')}
                onResetProgress={handleResetProgress}
              />
            )}

            {activePage === 'module' &&
              (activeTopic ? (
                <ModulePage
                  topic={activeTopic}
                  allTopics={MODULE_1_TOPICS}
                  activeSubtopicId={activeSubtopicId}
                  isCompleted={progress.completedTopics.includes(activeTopic.id)}
                  onSelectTopic={navigateToTopic}
                  onNavigateHome={() => navigateToPage('dashboard')}
                  onToggleComplete={handleToggleComplete}
                  onOpenPlayground={handleOpenPlayground}
                  onPlaygroundInteract={markPlaygroundAttempted}
                />
              ) : (
                <NotFound onNavigateHome={() => navigateToPage('dashboard')} />
              ))}

            {activePage === 'playground' && (
              <PlaygroundPage
                activeTab={playgroundTab}
                onTabChange={setPlaygroundTab}
                onNavigateHome={() => navigateToPage('dashboard')}
                onPlaygroundInteract={markPlaygroundAttempted}
              />
            )}

            {activePage === 'python' && (
              <PythonHubPage
                onNavigateHome={() => navigateToPage('dashboard')}
                onOpenPythonNotes={() =>
                  navigateToTopic('python-implementation')
                }
              />
            )}

            {activePage === 'assessment' && (
              <AssessmentPage
                mcqs={MODULE1_MCQS}
                onNavigateHome={() => navigateToPage('dashboard')}
                onOpenPlayground={handleOpenPlayground}
                onOpenExercisesNotes={() =>
                  navigateToTopic('practice-exercises')
                }
                onRecordQuiz={recordQuizAttempt}
              />
            )}

            {activePage === 'not-found' && (
              <NotFound onNavigateHome={() => navigateToPage('dashboard')} />
            )}
          </Box>
        </Box>

        <Snackbar
          open={snackbar !== null}
          autoHideDuration={2600}
          onClose={() => setSnackbar(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity="success"
            variant="filled"
            onClose={() => setSnackbar(null)}
          >
            {snackbar}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
};

export default App;
