'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';

interface StatCardProps {
  iconUrl: string;
  value: string;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ iconUrl, value, label }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        alignItems: 'center',
        backgroundColor: '#2196f3',
        color: '#fff',
        padding: 2,
        width: 200,
        textAlign: 'center',
      }}
    >
      <Box component="img" src={iconUrl} alt={label} sx={{ width: 40, height: 40, marginBottom: 1 }} />
      <Typography variant="h4" fontWeight={600} sx={{ margin: 1 }}>
        {value}
      </Typography>
      <Typography variant="body1" fontWeight={600}>
        {label}
      </Typography>
    </Box>
  );
};

export default StatCard;
