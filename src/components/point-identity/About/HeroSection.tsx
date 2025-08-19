'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const HeroSection: React.FC = () => {
  const { about } = useDictionary();

  return (
    <Box sx={{ py: 8, color: 'primary.contrastText', bgcolor: 'background.level1', width: '100vw' }}>
      <Container maxWidth="lg">
        <Typography
          fontWeight={700}
          variant="h2"
          component="h1"
          gutterBottom
          sx={{ textAlign: { xs: 'left', md: 'center' } }}
        >
          {about.header_title}
        </Typography>
        <Typography variant="subtitle1" sx={{ mb: 4 }}>
          {about.header_text}
        </Typography>
      </Container>
    </Box>
  );
};

export default HeroSection;
