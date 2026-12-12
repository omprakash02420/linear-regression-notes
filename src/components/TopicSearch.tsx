import React from 'react';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

interface TopicSearchProps {
  query: string;
  onQueryChange: (q: string) => void;
}

export const TopicSearch: React.FC<TopicSearchProps> = ({
  query,
  onQueryChange,
}) => {
  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search topics in this module..."
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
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
              aria-label="Clear topic filter"
              onClick={() => onQueryChange('')}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        ) : null,
      }}
    />
  );
};
