'use client';

import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const HeroSection: React.FC = () => {
  const { home } = useDictionary();

  return (
    <Box sx={{ py: 8, color: 'primary.contrastText', bgcolor: 'background.level1', width: '100vw' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* image for mobile */}
          {/* <Grid item xs={12} md={6} display={{ md: 'none' }} textAlign="center">
            <Box
              component="img"
              src="/assets/hero_img.png" // Replace with the path to your image
              alt="Cyber Security"
              sx={{ width: '90%', objectFit: 'contain' }}
            />
          </Grid> */}
          {/* image for desktop */}
          <Grid item width="100%">
            <Typography
              color="primary.contrastText"
              variant="h3"
              component="h1"
              fontWeight={700}
              py={2}
              gutterBottom
              textAlign="center"
            >
              {/* Radical Protection Against {`Today's`} and {`Tomorrow's`} Cyber Threats. */}
              {home.header_title}
            </Typography>
            {/* <Typography color="primary.contrastText" variant="subtitle1" py={2} gutterBottom>
              {home.header_text}
            </Typography> */}
            {/* <Stack direction="row" spacing={4} sx={{ width: '100%' }}>
              <Link href={paths.ifenderWeb.demo} style={{ flexGrow: 1 }}>
                <Button variant="contained" color="primary" size="large" sx={{ width: '100%' }}>
                  {home.header_request_demo_button}
                </Button>
              </Link>
              <Link href={paths.ifenderWeb.individual} style={{ flexGrow: 1 }}>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    width: '100%',
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      cursor: 'pointer',
                    },
                  }}
                >
                  {home.header_individual_button}
                </Button>
              </Link>
            </Stack> */}
          </Grid>
          {/* <Grid item xs={12} md={6} display={{ xs: 'none', md: 'block' }}>
            <Box
              component="img"
              src="/assets/hero_img.png" // Replace with the path to your image
              alt="Cyber Security"
              sx={{ width: '90%', objectFit: 'contain' }}
            />
          </Grid> */}
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;
