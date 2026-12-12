import React, { useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  PaletteMode,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SchoolIcon from '@mui/icons-material/School';
import HomeIcon from '@mui/icons-material/Home';
import ScienceIcon from '@mui/icons-material/Science';
import { SearchResult } from '../utils/search';
import { ThemeToggle } from './ThemeToggle';
import { UniversalSearch } from './UniversalSearch';

interface HeaderProps {
  mode: PaletteMode;
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
  onNavigateHome: () => void;
  onNavigatePlayground: () => void;
  onNavigateAssessment: () => void;
  completionPercent: number;
  universalQuery: string;
  onUniversalQueryChange: (q: string) => void;
  universalResults: SearchResult[];
  onSelectSearchResult: (res: SearchResult) => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onToggleTheme,
  onToggleSidebar,
  onNavigateHome,
  onNavigatePlayground,
  onNavigateAssessment,
  completionPercent,
  universalQuery,
  onUniversalQueryChange,
  universalResults,
  onSelectSearchResult,
}) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="default"
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          gap: { xs: 1, md: 2 },
          minHeight: { xs: 60, sm: 68 },
          px: { xs: 1.5, sm: 2.5 },
        }}
      >
        {/* Left Section */}
        <Stack direction="row" alignItems="center" spacing={1} flexShrink={0}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="Toggle navigation drawer"
            onClick={onToggleSidebar}
          >
            <MenuIcon />
          </IconButton>

          <Box
            onClick={onNavigateHome}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: 'primary.main',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SchoolIcon fontSize="small" />
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography
                variant="subtitle1"
                fontWeight={700}
                lineHeight={1.15}
                color="text.primary"
              >
                ML Interactive Notes
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Machine Learning Learning Hub
              </Typography>
            </Box>
          </Box>
        </Stack>

        {/* Centre Section: Universal Search */}
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            px: { xs: 0.5, md: 2 },
          }}
        >
          <UniversalSearch
            query={universalQuery}
            onQueryChange={onUniversalQueryChange}
            results={universalResults}
            onSelectResult={onSelectSearchResult}
          />
        </Box>

        {/* Right Section */}
        <Stack direction="row" alignItems="center" spacing={0.5} flexShrink={0}>
          <Tooltip title="Dashboard / Home">
            <IconButton
              color="inherit"
              onClick={onNavigateHome}
              aria-label="Home dashboard"
            >
              <HomeIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Interactive Playground">
            <IconButton
              color="inherit"
              onClick={onNavigatePlayground}
              aria-label="Interactive playground"
              sx={{ display: { xs: 'none', md: 'inline-flex' } }}
            >
              <ScienceIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={`Module Progress: ${completionPercent}%`}>
            <Chip
              size="small"
              color={completionPercent === 100 ? 'success' : 'primary'}
              variant="outlined"
              label={`${completionPercent}%`}
              onClick={onNavigateHome}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                fontWeight: 600,
              }}
            />
          </Tooltip>

          <ThemeToggle mode={mode} onToggle={onToggleTheme} />

          <Tooltip title="Student Profile & Shortcuts">
            <IconButton
              size="small"
              onClick={(e) => setAnchorEl(e.currentTarget)}
              aria-label="Student menu"
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: '0.85rem',
                  bgcolor: 'primary.main',
                }}
              >
                CS
              </Avatar>
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem disabled>
              <Typography variant="caption" fontWeight={600}>
                B.Tech CSE / Data Science Learner
              </Typography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                onNavigateHome();
              }}
            >
              Dashboard ({completionPercent}% Complete)
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                onNavigatePlayground();
              }}
            >
              Open Playground
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                onNavigateAssessment();
              }}
            >
              Assessment Centre
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
