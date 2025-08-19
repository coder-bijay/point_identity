'use client';

import React from 'react';
import RouterLink from 'next/link';
import { Link, Typography } from '@mui/material';

import { paths } from '@/paths';

import { useDictionary } from './dictionary-provider/DictionaryContext';

function PolicyFooter() {
  const { general } = useDictionary();

  return (
    <Typography variant="body2" mt={2}>
      {general.byclicking_text}{' '}
      <Link component={RouterLink} href={paths.privacyPolicy} variant="subtitle2" sx={{ color: '#037FFF' }}>
        {general.privacy_label}
      </Link>{' '}
      {general.privacy_and_terms}{' '}
      <Link component={RouterLink} href={paths.toc} variant="subtitle2" sx={{ color: '#037FFF' }}>
        {general.terms_label}
      </Link>
    </Typography>
  );
}

export default PolicyFooter;
