import React from 'react';
import { IconButton, PaletteMode, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';

interface ThemeToggleProps {
  mode: PaletteMode;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ mode, onToggle }) => {
  return (
    <Tooltip
      title={mode === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
    >
      <IconButton
        color="inherit"
        onClick={onToggle}
        aria-label="Toggle light and dark theme"
      >
        {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
