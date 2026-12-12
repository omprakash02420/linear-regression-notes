import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { pythonImplementationTopic } from '../content/module1/python-implementation';
import { CodeBlockData } from '../content/types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CodeBlock } from '../components/CodeBlock';

interface PythonHubPageProps {
  onNavigateHome: () => void;
  onOpenPythonNotes: () => void;
}

export const PythonHubPage: React.FC<PythonHubPageProps> = ({
  onNavigateHome,
  onOpenPythonNotes,
}) => {
  const codeBlocks: Array<{ subtopicTitle: string; block: CodeBlockData }> = [];

  for (const sub of pythonImplementationTopic.subtopics) {
    for (const block of sub.blocks) {
      if (block.type === 'code') {
        codeBlocks.push({ subtopicTitle: sub.title, block });
      }
    }
  }

  const completeProgram = codeBlocks.find((c) => c.block.isCompleteProgram);
  const stepSnippets = codeBlocks.filter((c) => !c.block.isCompleteProgram);

  return (
    <Box maxWidth={920}>
      <Breadcrumbs
        items={[
          { label: 'Dashboard', onClick: onNavigateHome },
          { label: 'Python Code Learning Environment' },
        ]}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        mb={2}
      >
        <Box>
          <Typography variant="h1" gutterBottom>
            Python Code Learning Environment
          </Typography>
          <Typography variant="body1" color="text.secondary">
            All copyable Scikit-learn, Pandas, NumPy, and Matplotlib examples
            from Section 6 of Module 1.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<MenuBookIcon />}
          onClick={onOpenPythonNotes}
          sx={{ flexShrink: 0 }}
        >
          Read Full Section 6 Notes
        </Button>
      </Stack>

      <Alert severity="info" sx={{ mb: 3 }}>
        <AlertTitle>Copyable Python Reference Code</AlertTitle>
        This learning environment provides syntax-highlighted, copyable Python
        code with step-by-step explanations and static reference outputs from
        the notes. Python execution is not simulated or executed in the browser
        — paste into Jupyter Notebook, Google Colab, or your local Python
        environment to run.
      </Alert>

      {completeProgram && (
        <Box mb={4}>
          <Typography variant="h2" gutterBottom>
            Complete Linear Regression Python Program
          </Typography>
          <CodeBlock
            title={completeProgram.block.title}
            language={completeProgram.block.language}
            code={completeProgram.block.code}
            explanation={completeProgram.block.explanation}
            expectedOutput={completeProgram.block.expectedOutput}
            isCompleteProgram
          />
        </Box>
      )}

      <Divider sx={{ my: 3 }} />

      <Typography variant="h2" gutterBottom>
        Step-by-Step Code Walkthroughs (6.1 – 6.13)
      </Typography>

      {stepSnippets.map((entry, idx) => (
        <Box key={idx} mb={3}>
          <Typography variant="subtitle1" fontWeight={600} color="primary">
            {entry.subtopicTitle}
          </Typography>
          <CodeBlock
            title={entry.block.title}
            language={entry.block.language}
            code={entry.block.code}
            explanation={entry.block.explanation}
            expectedOutput={entry.block.expectedOutput}
            defaultExpanded={idx < 3}
          />
        </Box>
      ))}
    </Box>
  );
};
