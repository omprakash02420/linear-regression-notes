import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';

interface NotFoundProps {
  onNavigateHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigateHome }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h2" gutterBottom>
        Section Not Found
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={3}>
        The requested topic or page could not be found in Module 1.
      </Typography>
      <Button
        variant="contained"
        startIcon={<HomeIcon />}
        onClick={onNavigateHome}
      >
        Return to Dashboard
      </Button>
    </Box>
  );
};
