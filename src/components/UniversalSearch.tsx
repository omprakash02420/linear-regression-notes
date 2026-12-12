import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Chip,
  ClickAwayListener,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  Paper,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { SearchResult } from '../utils/search';

interface UniversalSearchProps {
  query: string;
  onQueryChange: (q: string) => void;
  results: SearchResult[];
  onSelectResult: (result: SearchResult) => void;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={idx}
            style={{
              backgroundColor: 'rgba(26, 115, 232, 0.22)',
              color: 'inherit',
              padding: '0 2px',
              borderRadius: 3,
              fontWeight: 600,
            }}
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

export const UniversalSearch: React.FC<UniversalSearchProps> = ({
  query,
  onQueryChange,
  results,
  onSelectResult,
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  const handleSelect = (res: SearchResult) => {
    onSelectResult(res);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  const showDropdown = open && query.trim().length > 0;

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box sx={{ position: 'relative', width: '100%', maxWidth: 520 }}>
        <TextField
          inputRef={inputRef}
          fullWidth
          size="small"
          placeholder="Search anything in Linear Regression..."
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onQueryChange(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255,255,255,0.06)'
                  : '#f1f5f9',
              borderRadius: 2,
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
            endAdornment: query ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label="Clear universal search"
                  onClick={() => {
                    onQueryChange('');
                    inputRef.current?.focus();
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
        />

        {showDropdown && (
          <Paper
            elevation={6}
            sx={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              left: 0,
              right: 0,
              zIndex: 1400,
              maxHeight: 420,
              overflowY: 'auto',
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            {results.length === 0 ? (
              <Box sx={{ p: 2.5, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  No matching content found for &ldquo;{query}&rdquo;.
                </Typography>
              </Box>
            ) : (
              <List dense disablePadding>
                {results.map((res, idx) => (
                  <ListItemButton
                    key={res.id}
                    selected={idx === activeIndex}
                    onClick={() => handleSelect(res)}
                    sx={{
                      py: 1.25,
                      px: 2,
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      borderBottom: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      width="100%"
                      justifyContent="space-between"
                      mb={0.5}
                    >
                      <Typography variant="caption" color="primary" fontWeight={600}>
                        {res.topicTitle} → {res.subtopicTitle}
                      </Typography>
                      <Chip
                        size="small"
                        label={res.category}
                        variant="outlined"
                        sx={{ height: 20, fontSize: '0.68rem' }}
                      />
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      <HighlightedText text={res.snippet} query={query} />
                    </Typography>
                  </ListItemButton>
                ))}
              </List>
            )}
          </Paper>
        )}
      </Box>
    </ClickAwayListener>
  );
};
