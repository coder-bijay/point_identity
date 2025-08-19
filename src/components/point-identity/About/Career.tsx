'use client';

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const CareerSection: React.FC = () => {
  const { about } = useDictionary();

  return (
    <Box sx={{ py: 8, width: '100vw', bgcolor: 'background.level2' }}>
      <Container maxWidth="lg">
        <Typography
          fontWeight={700}
          variant="h3"
          component="h3"
          gutterBottom
          sx={{ textAlign: { xs: 'left', md: 'center' } }}
        >
          {about.ifender_careers_title}
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left', px: { md: 'auto', xs: 1 }, my: 4 }}>
          {about.ifender_careers_text1}{' '}
          <a
            href="mailto:talents@ifender.co"
            style={{
              textDecoration: 'none',
              color: '#007fff',
            }}
          >
            {about.ifender_careers_email_link}
          </a>
          {about.ifender_careers_text2}
        </Typography>
      </Container>
    </Box>
  );
};

export default CareerSection;
