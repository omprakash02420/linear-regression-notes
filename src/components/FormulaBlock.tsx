import React, { useMemo } from 'react';
import katex from 'katex';
import { Box, Paper, Typography, useTheme } from '@mui/material';

interface FormulaBlockProps {
  latex: string;
  label?: string;
  explanation?: string;
  inline?: boolean;
}

export const FormulaBlock: React.FC<FormulaBlockProps> = ({
  latex,
  label,
  explanation,
  inline = false,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: !inline,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, inline]);

  if (inline) {
    return (
      <Box
        component="span"
        sx={{ display: 'inline-block', verticalAlign: 'middle', mx: 0.25 }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        my: 2,
        px: 2.5,
        py: 1.75,
        borderRadius: 2,
        backgroundColor: isDark ? 'rgba(56, 139, 253, 0.06)' : '#f8fafc',
        borderColor: isDark ? 'rgba(110, 168, 254, 0.25)' : '#dbe3ef',
        overflowX: 'auto',
      }}
    >
      {label && (
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: 0.6,
            color: 'primary.main',
            mb: 0.5,
          }}
        >
          {label}
        </Typography>
      )}
      <Box
        sx={{
          textAlign: 'center',
          color: 'text.primary',
          '& .katex-display': { my: 0.5 },
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {explanation && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, textAlign: 'center' }}
        >
          {explanation}
        </Typography>
      )}
    </Paper>
  );
};
