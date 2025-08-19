import React from 'react';
import { Box } from '@mui/material';

import AboutSection from '@/components/point-identity/About/About';
import CareerSection from '@/components/point-identity/About/Career';
import HeroSection from '@/components/point-identity/About/HeroSection';
import ValuesSection from '@/components/point-identity/About/Value';

function Page() {
  return (
    <Box minHeight="100vh">
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <CareerSection />
    </Box>
  );
}

export default Page;
