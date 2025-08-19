import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

interface LoaderProps {
  size?: number; // Optional size prop
  thickness?: number; // Optional thickness prop
  color?: 'primary' | 'secondary' | 'inherit'; // Optional color prop
  text?: string; // Optional text prop
}

export function Loader({
  size = 40,
  thickness = 4,
  color = 'primary',
  text = 'Fetching data...', // Default text
}: LoaderProps): React.JSX.Element {
  return (
    <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="45vh">
      <CircularProgress size={size} thickness={thickness} color={color} />
      {text && (
        <Typography variant="body1" color="textSecondary" style={{ marginTop: '16px', fontWeight: '500' }}>
          {text}
        </Typography>
      )}
    </Box>
  );
}
