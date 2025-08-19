'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const AboutSection: React.FC = () => {
  const { about } = useDictionary();

  return (
    <Box sx={{ py: 8, width: '100vw', bgcolor: 'background.level2' }}>
      <Container maxWidth="lg">
        <Typography
          fontWeight={650}
          variant="h3"
          component="h3"
          gutterBottom
          sx={{ textAlign: { xs: 'left', md: 'center' } }}
        >
          {about.ifender_title}
        </Typography>
        <Typography variant="subtitle1" sx={{ textAlign: 'left', mb: 4 }}>
          {about.ifender_text}
        </Typography>
        <Box textAlign="center">
          <Link
            href={{
              pathname: `./product/internet-defense-suite`,
              query: {
                navigateFrom: 'home',
              },
            }}
          >
            <Button variant="contained" color="primary" size="large">
              {about.ifender_button_label}
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutSection;
