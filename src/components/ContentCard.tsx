import React from 'react';
import { Box, Paper, Stack, Typography, useTheme } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export type CardVariant =
  | 'definition'
  | 'example'
  | 'note'
  | 'remember'
  | 'warning';

interface ContentCardProps {
  variant: CardVariant;
  title: string;
  children: React.ReactNode;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  variant,
  title,
  children,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const config: Record<
    CardVariant,
    { accent: string; bg: string; icon: React.ReactNode }
  > = {
    definition: {
      accent: theme.palette.primary.main,
      bg: isDark ? 'rgba(66, 133, 244, 0.08)' : '#f0f6ff',
      icon: <MenuBookIcon fontSize="small" color="primary" />,
    },
    example: {
      accent: theme.palette.secondary.main,
      bg: isDark ? 'rgba(45, 212, 191, 0.06)' : '#f3faf9',
      icon: <LightbulbOutlinedIcon fontSize="small" color="secondary" />,
    },
    remember: {
      accent: theme.palette.success.main,
      bg: isDark ? 'rgba(63, 185, 80, 0.08)' : '#f2fbf5',
      icon: <BookmarkBorderIcon fontSize="small" color="success" />,
    },
    note: {
      accent: theme.palette.info.main,
      bg: isDark ? 'rgba(88, 166, 255, 0.07)' : '#f4f9fd',
      icon: <InfoOutlinedIcon fontSize="small" color="info" />,
    },
    warning: {
      accent: theme.palette.warning.main,
      bg: isDark ? 'rgba(210, 153, 34, 0.08)' : '#fffaf0',
      icon: <WarningAmberIcon fontSize="small" color="warning" />,
    },
  };

  const style = config[variant];

  return (
    <Paper
      variant="outlined"
      sx={{
        my: 2,
        p: 2.25,
        borderRadius: 2,
        backgroundColor: style.bg,
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0',
        borderLeft: `4px solid ${style.accent}`,
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
        {style.icon}
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
      </Stack>
      <Box>{children}</Box>
    </Paper>
  );
};
