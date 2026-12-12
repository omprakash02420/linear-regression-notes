import React from 'react';
import {
  Box,
  Collapse,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useTheme,
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import CodeIcon from '@mui/icons-material/Code';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import PendingOutlinedIcon from '@mui/icons-material/PendingOutlined';
import { Topic } from '../content/types';
import { TopicSearch } from './TopicSearch';

export const DRAWER_WIDTH = 300;

export type ActivePage =
  | 'dashboard'
  | 'module'
  | 'playground'
  | 'python'
  | 'assessment'
  | 'not-found';

interface SidebarProps {
  topics: Topic[];
  allTopicsCount: number;
  activePage: ActivePage;
  activeTopicId: string;
  activeSubtopicId: string | null;
  completedTopics: string[];
  expandedGroups: Record<string, boolean>;
  onToggleGroup: (topicId: string) => void;
  sidebarQuery: string;
  onSidebarQueryChange: (q: string) => void;
  onSelectPage: (page: ActivePage) => void;
  onSelectTopic: (topicId: string, subtopicId?: string) => void;
  mobileOpen: boolean;
  desktopOpen: boolean;
  isDesktop: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  topics,
  activePage,
  activeTopicId,
  activeSubtopicId,
  completedTopics,
  expandedGroups,
  onToggleGroup,
  sidebarQuery,
  onSidebarQueryChange,
  onSelectPage,
  onSelectTopic,
  mobileOpen,
  desktopOpen,
  isDesktop,
  onCloseMobile,
}) => {
  const theme = useTheme();

  const handleTopicNav = (topicId: string, subtopicId?: string) => {
    onSelectTopic(topicId, subtopicId);
    if (!isDesktop) {
      onCloseMobile();
    }
  };

  const handlePageNav = (page: ActivePage) => {
    onSelectPage(page);
    if (!isDesktop) {
      onCloseMobile();
    }
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Toolbar sx={{ minHeight: { xs: 60, sm: 68 } }} />

      <Box sx={{ p: 1.5 }}>
        <TopicSearch
          query={sidebarQuery}
          onQueryChange={onSidebarQueryChange}
        />
      </Box>

      <Divider />

      <Box sx={{ flexGrow: 1, overflowY: 'auto', py: 1 }}>
        {/* Primary Views */}
        <List dense disablePadding sx={{ px: 1, mb: 1 }}>
          <ListItemButton
            selected={activePage === 'dashboard'}
            onClick={() => handlePageNav('dashboard')}
            sx={{ borderRadius: 1.5, mb: 0.25 }}
          >
            <ListItemIcon sx={{ minWidth: 34 }}>
              <HomeOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Learning Dashboard"
              primaryTypographyProps={{ fontWeight: 500, fontSize: '0.88rem' }}
            />
          </ListItemButton>

          <ListItemButton
            selected={activePage === 'playground'}
            onClick={() => handlePageNav('playground')}
            sx={{ borderRadius: 1.5, mb: 0.25 }}
          >
            <ListItemIcon sx={{ minWidth: 34 }}>
              <ScienceOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Interactive Playground"
              primaryTypographyProps={{ fontWeight: 500, fontSize: '0.88rem' }}
            />
          </ListItemButton>

          <ListItemButton
            selected={activePage === 'python'}
            onClick={() => handlePageNav('python')}
            sx={{ borderRadius: 1.5, mb: 0.25 }}
          >
            <ListItemIcon sx={{ minWidth: 34 }}>
              <CodeIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Python Code Hub"
              primaryTypographyProps={{ fontWeight: 500, fontSize: '0.88rem' }}
            />
          </ListItemButton>

          <ListItemButton
            selected={activePage === 'assessment'}
            onClick={() => handlePageNav('assessment')}
            sx={{ borderRadius: 1.5 }}
          >
            <ListItemIcon sx={{ minWidth: 34 }}>
              <QuizOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary="Assessment & MCQs"
              primaryTypographyProps={{ fontWeight: 500, fontSize: '0.88rem' }}
            />
          </ListItemButton>
        </List>

        <Divider sx={{ my: 1 }} />

        <Typography
          variant="caption"
          fontWeight={700}
          color="text.secondary"
          sx={{ px: 2, py: 0.75, display: 'block', letterSpacing: 0.5 }}
        >
          MODULE 1: LINEAR REGRESSION IN MACHINE LEARNING
        </Typography>

        {topics.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ px: 2, py: 2 }}
          >
            No matching topics found.
          </Typography>
        ) : (
          <List dense disablePadding sx={{ px: 1 }}>
            {topics.map((topic) => {
              const isTopicActive =
                activePage === 'module' && activeTopicId === topic.id;
              const isExpanded =
                Boolean(sidebarQuery.trim()) ||
                Boolean(expandedGroups[topic.id]) ||
                isTopicActive;
              const isCompleted = completedTopics.includes(topic.id);

              return (
                <Box key={topic.id} sx={{ mb: 0.25 }}>
                  <Stack direction="row" alignItems="center">
                    <ListItemButton
                      selected={isTopicActive && !activeSubtopicId}
                      onClick={() => handleTopicNav(topic.id)}
                      sx={{
                        borderRadius: 1.5,
                        py: 0.75,
                        pr: 0.5,
                        flexGrow: 1,
                      }}
                    >
                      <ListItemText
                        primary={topic.shortTitle}
                        primaryTypographyProps={{
                          fontSize: '0.86rem',
                          fontWeight: isTopicActive ? 700 : 500,
                          color: isTopicActive ? 'primary.main' : 'text.primary',
                        }}
                      />
                      {isCompleted && (
                        <CheckCircleIcon
                          color="success"
                          sx={{ fontSize: 16, ml: 0.5 }}
                        />
                      )}
                      {topic.isIncompleteSection && !isCompleted && (
                        <PendingOutlinedIcon
                          color="warning"
                          sx={{ fontSize: 15, ml: 0.5 }}
                        />
                      )}
                    </ListItemButton>

                    <IconButton
                      size="small"
                      onClick={() => onToggleGroup(topic.id)}
                      aria-label={`Expand ${topic.shortTitle}`}
                    >
                      {isExpanded ? (
                        <ExpandLess fontSize="small" />
                      ) : (
                        <ExpandMore fontSize="small" />
                      )}
                    </IconButton>
                  </Stack>

                  <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding dense>
                      {topic.subtopics.map((sub) => {
                        const isSubActive =
                          isTopicActive && activeSubtopicId === sub.id;
                        return (
                          <ListItemButton
                            key={sub.id}
                            selected={isSubActive}
                            onClick={() => handleTopicNav(topic.id, sub.id)}
                            sx={{
                              pl: 3,
                              py: 0.5,
                              borderRadius: 1.25,
                              ml: 0.5,
                              borderLeft: isSubActive
                                ? `2px solid ${theme.palette.primary.main}`
                                : `2px solid transparent`,
                            }}
                          >
                            <ListItemText
                              primary={sub.title}
                              primaryTypographyProps={{
                                fontSize: '0.8rem',
                                color: isSubActive
                                  ? 'primary.main'
                                  : 'text.secondary',
                                fontWeight: isSubActive ? 600 : 400,
                              }}
                            />
                          </ListItemButton>
                        );
                      })}
                    </List>
                  </Collapse>
                </Box>
              );
            })}
          </List>
        )}
      </Box>
    </Box>
  );

  if (isDesktop) {
    return (
      <Drawer
        variant="persistent"
        open={desktopOpen}
        sx={{
          width: desktopOpen ? DRAWER_WIDTH : 0,
          flexShrink: 0,
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onCloseMobile}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};
