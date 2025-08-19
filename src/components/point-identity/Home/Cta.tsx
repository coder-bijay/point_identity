'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Typography } from '@mui/material';

import { paths } from '@/paths';
import { useDictionary } from '@/components/core/dictionary-provider/DictionaryContext';

const Cta: React.FC = () => {
  const { home } = useDictionary();

  return (
    <Box sx={{ py: 8, width: '100vw' }}>
      <Container maxWidth="lg">
        <Box textAlign="center">
          <Typography fontWeight={700} variant="h4" component="h2" mb={4} gutterBottom>
            {home.what_ifender_title}
          </Typography>
          <Typography variant="body1" paragraph textAlign="justify">
            {home.what_ifender_text}
          </Typography>
          <Link
            href={{
              pathname: `.${paths.ifenderWeb.product.ids}`,
              query: {
                navigateFrom: 'home',
              },
            }}
          >
            <Button variant="contained" color="primary" size="large" sx={{ my: 4 }}>
              {home.learning_about_products_button}
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default Cta;
