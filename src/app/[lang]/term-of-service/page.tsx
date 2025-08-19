import * as React from 'react';
import { getDictionary } from '@/get-dictionary';
import { type LanguageParams } from '@/interfaces/language-params.interface';
import { Box, Container, List, ListItem, Typography } from '@mui/material';

async function Page({ params }: { params: LanguageParams['params'] }) {
  const { terms } = await getDictionary(params.lang);

  return (
    <Container maxWidth="lg">
      <Box mt={4} mb={4}>
        <Typography variant="h1" fontSize="2.7rem" gutterBottom>
          {terms.title}
        </Typography>
        <Typography variant="body2" fontWeight={500} gutterBottom>
          {terms.last_updated}
        </Typography>
        <Box my={5}>
          <Typography variant="h5" gutterBottom>
            Terms of Service
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.definition_text_p1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.definition_text_p2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.definition_text_p3}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.definition_text_p4}
          </Typography>

          <Typography variant="h6" gutterBottom>
            1. {terms.ch1}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            1.1 {terms.ch1_1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch1_1_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            1.2 {terms.ch1_2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch1_2_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            1.3 {terms.ch1_3}
          </Typography>
          <Typography variant="body1" paragraph>
            1.3.1 {terms.ch1_3_1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch1_3_1_text}
          </Typography>
          <Typography variant="body1" paragraph>
            1.3.2 {terms.ch1_3_2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch1_3_2_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            2. {terms.ch2}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            2.1 {terms.ch2_1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_1_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            2.2 {terms.ch2_2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_2_text}
          </Typography>
          <List>
            <ListItem>- {terms.ch2_2_text_a}</ListItem>
            <ListItem>- {terms.ch2_2_text_b}</ListItem>
            <ListItem>- {terms.ch2_2_text_c}</ListItem>
            <ListItem>- {terms.ch2_2_text_d}</ListItem>
          </List>
          <Typography variant="subtitle1" gutterBottom>
            2.3 {terms.ch2_3}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_3_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            2.4 {terms.ch2_4}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_4_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            2.5 {terms.ch2_5}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_5_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            2.6 {terms.ch2_6}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch2_6_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            3. {terms.ch3}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch3_text_p1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch3_text_p2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch3_text_p3}
          </Typography>

          <Typography variant="h6" gutterBottom>
            {terms.ch4}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch4_text}
            <a href="/privacy-policy">{terms.ch4_privacy_link}</a>.
          </Typography>

          <Typography variant="h6" gutterBottom>
            5. {terms.ch5}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch5_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            {terms.ch6}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            6.1 {terms.ch6_1}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch6_1_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            6.2 {terms.ch6_2}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch6_2_text}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            6.3 {terms.ch6_3}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch6_3_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            {terms.ch7}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch7_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            8. {terms.ch8}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch8_text_a}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch8_text_b}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch8_text_c}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch8_text_d}
          </Typography>

          <Typography variant="h6" gutterBottom>
            9. {terms.ch9}
          </Typography>
          <Typography variant="body1" paragraph>
            {terms.ch9_text}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}

export default Page;
