import * as React from 'react';
import { ContactTypeEnum } from '@/enum/contact.enum';
import { getDictionary, type DictionaryType } from '@/get-dictionary';
import { type LanguageParams } from '@/interfaces/language-params.interface';
import { Box, Container, Grid, Typography } from '@mui/material';

import Faq from '@/components/core/Faq';
import RequestDemoForm from '@/components/point-identity/Demo/RequestDemoForm';
import FeatureList from '@/components/point-identity/Partner/FeatureList';

const getFeatures = (request: DictionaryType['contact']) => [
  request.feature_1,
  request.feature_2,
  request.feature_3,
  request.feature_4,
  request.feature_5,
];

async function Page({ params }: { params: LanguageParams['params'] }) {
  const { contact } = await getDictionary(params.lang);

  return (
    <>
      <Box bgcolor="background.level1" color="whitesmoke" width="100vw" py={6}>
        <Container maxWidth="lg">
          <Typography fontWeight={700} variant="h2" component="h1" textAlign="center">
            {contact.title}
          </Typography>
          <Typography
            fontWeight={600}
            variant="subtitle1"
            component="p"
            textAlign={{ md: 'center', xs: 'left' }}
            mt={4}
            px={{ md: 5 }}
          >
            {contact.text}
          </Typography>
        </Container>
      </Box>
      <Box width="100vw" py={4}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid mt={8} item xs={12} container spacing={4}>
              {/* Left Column: Features List */}
              <Grid item xs={12} md={6}>
                <Typography fontWeight={700} variant="h3" component="h3" gutterBottom>
                  {contact.feature_title}
                </Typography>
                <Typography variant="subtitle1" sx={{ textAlign: 'left', mb: 4 }}>
                  {contact.feature_subtitle}
                </Typography>
                <FeatureList features={getFeatures(contact)} />
              </Grid>

              {/* Right Column: Contact Form */}
              <Grid item xs={12} md={6}>
                <RequestDemoForm contactType={ContactTypeEnum.SALES} />
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Faq pt={4} />
    </>
  );
}

export default Page;
