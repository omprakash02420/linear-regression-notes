import React, { useEffect } from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Fab,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { ContentBlock, Topic } from '../content/types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContentCard } from '../components/ContentCard';
import { FormulaBlock } from '../components/FormulaBlock';
import { CodeBlock } from '../components/CodeBlock';
import { RichText } from '../components/RichText';
import { TopicNavigation } from '../components/TopicNavigation';
import { SlopeCalculator } from '../playground/SlopeCalculator';
import { InterceptCalculator } from '../playground/InterceptCalculator';
import { ResidualCalculator } from '../playground/ResidualCalculator';
import { MSECalculator } from '../playground/MSECalculator';
import { EquationCalculator } from '../playground/EquationCalculator';

interface ModulePageProps {
  topic: Topic;
  allTopics: Topic[];
  activeSubtopicId: string | null;
  isCompleted: boolean;
  onSelectTopic: (topicId: string, subtopicId?: string) => void;
  onNavigateHome: () => void;
  onToggleComplete: (topicId: string) => void;
  onOpenPlayground: (tab?: number) => void;
  onPlaygroundInteract: (activityId: string) => void;
}

export const ModulePage: React.FC<ModulePageProps> = ({
  topic,
  allTopics,
  activeSubtopicId,
  isCompleted,
  onSelectTopic,
  onNavigateHome,
  onToggleComplete,
  onOpenPlayground,
  onPlaygroundInteract,
}) => {
  const theme = useTheme();
  const currentIndex = allTopics.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < allTopics.length - 1
      ? allTopics[currentIndex + 1]
      : null;

  useEffect(() => {
    if (activeSubtopicId) {
      const el = document.getElementById(activeSubtopicId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [topic.id, activeSubtopicId]);

  const scrollToSubtopic = (subId: string) => {
    const el = document.getElementById(subId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const renderBlock = (block: ContentBlock, idx: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <Typography key={idx} variant="body1" paragraph>
            <RichText text={block.text} />
          </Typography>
        );

      case 'list': {
        const Tag = block.ordered ? 'ol' : 'ul';
        return (
          <Box
            component={Tag}
            key={idx}
            sx={{ pl: 3, my: 1.5, '& li': { mb: 0.75 } }}
          >
            {block.items.map((item, i) => (
              <li key={i}>
                <Typography variant="body1" component="span">
                  <RichText text={item} />
                </Typography>
              </li>
            ))}
          </Box>
        );
      }

      case 'definition':
        return (
          <ContentCard key={idx} variant="definition" title={block.title}>
            <Typography variant="body1">
              <RichText text={block.text} />
            </Typography>
          </ContentCard>
        );

      case 'formula':
        return (
          <FormulaBlock
            key={idx}
            latex={block.latex}
            label={block.label}
            explanation={block.explanation}
          />
        );

      case 'example':
        return (
          <ContentCard key={idx} variant="example" title={block.title}>
            {block.body.map((item, bIdx) => {
              if (item.kind === 'text') {
                return (
                  <Typography key={bIdx} variant="body1" paragraph>
                    <RichText text={item.value} />
                  </Typography>
                );
              }
              if (item.kind === 'formula') {
                return (
                  <FormulaBlock
                    key={bIdx}
                    latex={item.latex}
                    label={item.caption}
                  />
                );
              }
              if (item.kind === 'list') {
                const ListTag = item.ordered ? 'ol' : 'ul';
                return (
                  <Box
                    component={ListTag}
                    key={bIdx}
                    sx={{ pl: 3, my: 1, '& li': { mb: 0.5 } }}
                  >
                    {item.items.map((li, lIdx) => (
                      <li key={lIdx}>
                        <Typography variant="body1" component="span">
                          <RichText text={li} />
                        </Typography>
                      </li>
                    ))}
                  </Box>
                );
              }
              return (
                <TableContainer
                  key={bIdx}
                  component={Paper}
                  variant="outlined"
                  sx={{ my: 1.5 }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {item.headers.map((h, hIdx) => (
                          <TableCell key={hIdx}>
                            <RichText text={h} />
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {item.rows.map((row, rIdx) => (
                        <TableRow key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <TableCell key={cIdx}>
                              <RichText text={cell} />
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              );
            })}
          </ContentCard>
        );

      case 'table':
        return (
          <Box key={idx} my={2}>
            {block.caption && (
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                display="block"
                mb={0.75}
              >
                {block.caption}
              </Typography>
            )}
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {block.headers.map((h, hIdx) => (
                      <TableCell key={hIdx}>
                        <RichText text={h} />
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {block.rows.map((row, rIdx) => (
                    <TableRow key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <TableCell key={cIdx}>
                          <RichText text={cell} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );

      case 'code':
        return (
          <CodeBlock
            key={idx}
            title={block.title}
            language={block.language}
            code={block.code}
            explanation={block.explanation}
            expectedOutput={block.expectedOutput}
            isCompleteProgram={block.isCompleteProgram}
          />
        );

      case 'note':
      case 'remember':
      case 'warning':
        return (
          <ContentCard key={idx} variant={block.type} title={block.title}>
            {block.text && (
              <Typography variant="body1">
                <RichText text={block.text} />
              </Typography>
            )}
            {block.items && (
              <Box component="ul" sx={{ pl: 2.5, m: 0, '& li': { mb: 0.5 } }}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <Typography variant="body1" component="span">
                      <RichText text={item} />
                    </Typography>
                  </li>
                ))}
              </Box>
            )}
          </ContentCard>
        );

      case 'interactive': {
        if (block.widget === 'slope-calculator') {
          return (
            <SlopeCalculator
              key={idx}
              onInteract={() => onPlaygroundInteract('slope-calculator')}
            />
          );
        }
        if (block.widget === 'intercept-calculator') {
          return (
            <InterceptCalculator
              key={idx}
              onInteract={() => onPlaygroundInteract('intercept-calculator')}
            />
          );
        }
        if (block.widget === 'residual-calculator') {
          return (
            <ResidualCalculator
              key={idx}
              onInteract={() => onPlaygroundInteract('residual-calculator')}
            />
          );
        }
        if (block.widget === 'sse-mse-calculator') {
          return (
            <MSECalculator
              key={idx}
              onInteract={() => onPlaygroundInteract('sse-mse-calculator')}
            />
          );
        }
        if (block.widget === 'equation-calculator') {
          return (
            <EquationCalculator
              key={idx}
              onInteract={() => onPlaygroundInteract('equation-calculator')}
            />
          );
        }

        const targetTab =
          block.widget === 'gradient-descent-link'
            ? 1
            : block.widget === 'multiple-regression-link'
              ? 2
              : 0;

        return (
          <Card
            key={idx}
            sx={{
              my: 2,
              borderColor: 'primary.main',
              borderLeftWidth: 4,
            }}
          >
            <CardContent>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
              >
                <Box>
                  <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                    <ScienceOutlinedIcon color="primary" fontSize="small" />
                    <Typography variant="subtitle1" fontWeight={600}>
                      {block.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {block.description}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => onOpenPlayground(targetTab)}
                  sx={{ flexShrink: 0 }}
                >
                  Launch Playground
                </Button>
              </Stack>
            </CardContent>
          </Card>
        );
      }

      case 'incomplete':
        return (
          <Alert key={idx} severity="warning" variant="outlined" sx={{ my: 2 }}>
            <AlertTitle>{block.title}</AlertTitle>
            {block.reason}
          </Alert>
        );
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start' }}>
      {/* Main Notes Column */}
      <Box sx={{ flexGrow: 1, minWidth: 0, maxWidth: 880 }}>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', onClick: onNavigateHome },
            { label: 'Module 1: Linear Regression' },
            { label: topic.shortTitle },
          ]}
        />

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          gap={1.5}
          mb={1.5}
        >
          <Typography variant="h1">{topic.title}</Typography>
          {isCompleted && (
            <Chip
              icon={<CheckCircleIcon />}
              color="success"
              label="Topic Completed"
            />
          )}
        </Stack>

        <Typography variant="body1" color="text.secondary" paragraph>
          {topic.description}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        {topic.subtopics.map((sub) => (
          <Box
            key={sub.id}
            id={sub.id}
            sx={{ mb: 4.5, scrollMarginTop: '84px' }}
          >
            <Typography
              variant="h2"
              sx={{
                mb: 1.5,
                pb: 0.75,
                borderBottom: `1px solid ${theme.palette.divider}`,
              }}
            >
              {sub.title}
            </Typography>
            {sub.blocks.map((block, idx) => renderBlock(block, idx))}
          </Box>
        ))}

        <TopicNavigation
          prevTopic={prevTopic}
          nextTopic={nextTopic}
          isCompleted={isCompleted}
          onSelectTopic={(id) => onSelectTopic(id)}
          onToggleComplete={() => onToggleComplete(topic.id)}
        />
      </Box>

      {/* Optional Right-Side Contextual TOC (Wide Desktop) */}
      <Box
        sx={{
          display: { xs: 'none', xl: 'block' },
          width: 250,
          flexShrink: 0,
          position: 'sticky',
          top: 88,
        }}
      >
        <Paper variant="outlined" sx={{ p: 1.5 }}>
          <Typography
            variant="caption"
            fontWeight={700}
            color="text.secondary"
            sx={{ px: 1, pb: 1, display: 'block', letterSpacing: 0.5 }}
          >
            ON THIS PAGE
          </Typography>
          <List dense disablePadding>
            {topic.subtopics.map((sub) => (
              <ListItemButton
                key={sub.id}
                selected={activeSubtopicId === sub.id}
                onClick={() => scrollToSubtopic(sub.id)}
                sx={{ borderRadius: 1, py: 0.5 }}
              >
                <ListItemText
                  primary={sub.title}
                  primaryTypographyProps={{
                    fontSize: '0.8rem',
                    color:
                      activeSubtopicId === sub.id
                        ? 'primary.main'
                        : 'text.secondary',
                    fontWeight: activeSubtopicId === sub.id ? 600 : 400,
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Paper>
      </Box>

      {/* Back to Top Floating Action Button */}
      <Tooltip title="Back to top">
        <Fab
          size="small"
          color="primary"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1200,
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Tooltip>
    </Box>
  );
};
