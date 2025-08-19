'use client';

import React from 'react';
import { type DictionaryType } from '@/get-dictionary';
import { Box, Container, Grid, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const getValue = (about: DictionaryType['about']) => [
  {
    iconSrc: '/assets/icons/empaty.png',
    title: about.ifender_values_empathy,
    description: about.ifender_values_empathy_text,
  },
  {
    iconSrc: '/assets/icons/inclusivity_diversity.png',
    title: about.ifender_values_inclusivity,
    description: about.ifender_values_inclusivity_text,
  },
  {
    iconSrc: '/assets/icons/customer_success.png',
    title: about.ifender_values_customer_success,
    description: about.ifender_values_customer_success_text,
  },
  {
    iconSrc: '/assets/icons/integrity.png',
    title: about.ifender_values_integrity,
    description: about.ifender_values_integrity_text,
  },
  {
    iconSrc: '/assets/icons/innovation.png',
    title: about.ifender_values_innovation,
    description: about.ifender_values_innovation_text,
  },
  {
    iconSrc: '/assets/icons/excellence.png',
    title: about.ifender_values_excellence,
    description: about.ifender_values_excellence_text,
  },
];

const ValuesSection: React.FC = () => {
  const { about } = useDictionary();

  return (
    <Box sx={{ py: 8, width: '100vw' }}>
      <Container maxWidth="lg">
        <Typography
          fontWeight={700}
          variant="h3"
          component="h3"
          gutterBottom
          sx={{ textAlign: { xs: 'left', md: 'center' } }}
        >
          {about.ifender_values_title}
        </Typography>
        <Typography variant="subtitle1" component="p" gutterBottom sx={{ textAlign: 'left' }}>
          {about.ifender_values_text}
        </Typography>
        <Grid container spacing={4} py={4}>
          {getValue(about).map((value, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box textAlign="center">
                <Box component="img" src={value.iconSrc} alt={value.title} sx={{ height: 50, mb: 2 }} />
                <Typography variant="h5" component="h3" gutterBottom>
                  {value.title}
                </Typography>
                <Typography variant="body1" textAlign="left">
                  {value.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ValuesSection;
