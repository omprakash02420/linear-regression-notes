import React, { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import {
  Box,
  Button,
  Chip,
  Collapse,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';

interface CodeBlockProps {
  title: string;
  language: 'python' | 'bash';
  code: string;
  explanation?: string[];
  expectedOutput?: string;
  isCompleteProgram?: boolean;
  defaultExpanded?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  title,
  language,
  code,
  explanation,
  expectedOutput,
  isCompleteProgram = false,
  defaultExpanded = true,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(defaultExpanded);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        my: 2.5,
        overflow: 'hidden',
        borderRadius: 2,
        borderColor: isCompleteProgram
          ? 'primary.main'
          : isDark
            ? '#2d333b'
            : '#d0d7de',
        borderWidth: isCompleteProgram ? 1.5 : 1,
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
          backgroundColor: isDark ? '#1c2128' : '#f1f5f9',
          borderBottom: expanded ? `1px solid ${theme.palette.divider}` : 'none',
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <CodeIcon fontSize="small" color="primary" />
          <Typography variant="subtitle2" fontWeight={600}>
            {title}
          </Typography>
          <Chip
            size="small"
            label={language === 'bash' ? 'Shell' : 'Copyable Python'}
            variant="outlined"
            sx={{ height: 22, fontSize: '0.72rem' }}
          />
          {isCompleteProgram && (
            <Chip
              size="small"
              color="primary"
              label="Complete Program"
              sx={{ height: 22, fontSize: '0.72rem' }}
            />
          )}
        </Stack>

        <Stack direction="row" spacing={0.5} alignItems="center">
          <Tooltip title={copied ? 'Copied!' : 'Copy code'}>
            <Button
              size="small"
              variant="outlined"
              startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
              onClick={handleCopy}
              color={copied ? 'success' : 'primary'}
            >
              {copied ? 'Copied' : 'Copy Code'}
            </Button>
          </Tooltip>
          <Tooltip title={expanded ? 'Collapse' : 'Expand'}>
            <IconButton
              size="small"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={expanded ? 'Collapse code' : 'Expand code'}
            >
              {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>

      <Collapse in={expanded}>
        <Box
          sx={{
            overflowX: 'auto',
            backgroundColor: isDark ? '#0d1117' : '#f8fafc',
            px: 2,
            py: 1.5,
            fontSize: '0.85rem',
            lineHeight: 1.6,
          }}
        >
          <Highlight
            theme={isDark ? themes.vsDark : themes.github}
            code={code.trimEnd()}
            language={language}
          >
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre
                className={className}
                style={{
                  ...style,
                  margin: 0,
                  backgroundColor: 'transparent',
                  fontFamily:
                    "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
                  fontSize: '13.5px',
                }}
              >
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2.2em',
                        userSelect: 'none',
                        opacity: 0.45,
                        textAlign: 'right',
                        marginRight: '1em',
                      }}
                    >
                      {i + 1}
                    </span>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </Box>

        {expectedOutput && (
          <>
            <Divider />
            <Box
              sx={{
                px: 2,
                py: 1.5,
                backgroundColor: isDark ? '#12171e' : '#f1f5f9',
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" mb={0.75}>
                <TerminalIcon fontSize="small" color="action" />
                <Typography variant="caption" fontWeight={600} color="text.secondary">
                  EXPECTED REFERENCE OUTPUT (STATIC EXAMPLE)
                </Typography>
              </Stack>
              <Box
                component="pre"
                sx={{
                  m: 0,
                  p: 1.25,
                  borderRadius: 1,
                  backgroundColor: isDark ? '#0b0f14' : '#ffffff',
                  border: `1px solid ${theme.palette.divider}`,
                  fontFamily:
                    "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
                  fontSize: '12.5px',
                  overflowX: 'auto',
                }}
              >
                {expectedOutput}
              </Box>
            </Box>
          </>
        )}

        {explanation && explanation.length > 0 && (
          <>
            <Divider />
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                Step-by-Step Explanation
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {explanation.map((item, idx) => (
                  <Box component="li" key={idx} sx={{ mb: 0.5 }}>
                    <Typography variant="body2" color="text.secondary">
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </>
        )}
      </Collapse>
    </Paper>
  );
};
