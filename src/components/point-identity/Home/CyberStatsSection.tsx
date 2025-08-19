'use client';

import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const CyberStatsSection: React.FC = () => {
  const {
    home: { statistics },
  } = useDictionary();

  const stats = [
    {
      value: '3rd',
      description: statistics.cybercrime,
    },
    { value: '30.2%', description: statistics.bad_bots },
    { value: '66.6%', description: statistics.evasive_bad_bots },
    {
      value: '85%',
      description: statistics.email_phishing,
    },
    { value: '95%', description: statistics.human_error },
    { value: '98%', description: statistics.social_engineering },
  ];

  return (
    <Box sx={{ py: 8, width: '100vw' }}>
      <Container maxWidth="lg">
        <Typography fontWeight={700} variant="h4" component="h2" textAlign="center" gutterBottom>
          {statistics.title}
        </Typography>
        <Grid container spacing={8} py={5}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" component="p" color="primary">
                  {stat.value}
                </Typography>
                <Typography variant="body1" textAlign="justify">
                  {stat.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CyberStatsSection;
