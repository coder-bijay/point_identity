import * as React from 'react';
import { getDictionary } from '@/get-dictionary';
import { type LanguageParams } from '@/interfaces/language-params.interface';
import { Box, Container, Typography } from '@mui/material';

async function Page({ params }: { params: LanguageParams['params'] }) {
  const privacy = (await getDictionary(params.lang)).privacy;

  return (
    <Container maxWidth="lg">
      <Box mt={4} mb={4}>
        <Typography variant="h1" fontSize="2.7rem" gutterBottom>
          {privacy.title}
        </Typography>
        <Typography variant="body2" fontWeight={500} gutterBottom>
          {privacy.last_updated}
        </Typography>
        <Box my={5}>
          <Typography variant="h6" gutterBottom>
            {privacy.definition}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.definition_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            1. {privacy.ch1}
          </Typography>
          <Typography variant="subtitle1" gutterBottom>
            1.1 {privacy.ch1_1}
          </Typography>
          <Typography variant="body1" gutterBottom>
            - <strong>{privacy.ch1_1_a}</strong> {privacy.ch1_1_a_text}
            <br />- <strong>{privacy.ch1_1_b}</strong> {privacy.ch1_1_b_text}
            <br />- <strong>{privacy.ch1_1_c}</strong> {privacy.ch1_1_c_text}
            <br />- <strong>{privacy.ch1_1_d} </strong> {privacy.ch1_1_d_text}
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            1.2 {privacy.ch1_2}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch1_2_text}
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            1.2.1 {privacy.ch1_2_1}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch1_2_1_text}
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            1.2.2 {privacy.ch1_2_2}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch1_2_2_text}
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            1.2.3 {privacy.ch1_2_3}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch1_2_3_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            2. {privacy.ch2}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch2_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            3. {privacy.ch3}
          </Typography>
          <Typography component="div" variant="body1" gutterBottom>
            {privacy.ch3_text}
            <ul>
              <li>{privacy.ch3_text_a}</li>
              <li>{privacy.ch3_text_b}</li>
              <li>{privacy.ch3_text_c}</li>
              <li>{privacy.ch3_text_d}</li>
              <li>{privacy.ch3_text_e}</li>
              <li>{privacy.ch3_text_f}</li>
              <li>{privacy.ch3_text_g}</li>
              <li>{privacy.ch3_text_h}</li>
              <li>{privacy.ch3_text_i}</li>
              <li>{privacy.ch3_text_j}</li>
              <li>{privacy.ch3_text_k}</li>
              <li>{privacy.ch3_text_l}</li>
            </ul>
          </Typography>

          <Typography variant="h6" gutterBottom>
            4. {privacy.ch4}
          </Typography>
          <Typography component="div" variant="body1" gutterBottom>
            {privacy.ch4_text}
            <ul>
              <li>{privacy.ch4_text_a}</li>
              <li>{privacy.ch4_text_b}</li>
              <li>{privacy.ch4_text_c}</li>
            </ul>
          </Typography>

          <Typography variant="h6" gutterBottom>
            5. {privacy.ch5}
          </Typography>
          <Typography component="div" variant="body1" gutterBottom>
            {privacy.ch5_text1}
            <ul>
              <li>
                <strong>{privacy.ch5_a}</strong> {privacy.ch5_a_text}
              </li>
              <li>
                <strong>{privacy.ch5_b}</strong> {privacy.ch5_b_text}
              </li>
              <li>
                <strong>{privacy.ch5_c}</strong> {privacy.ch5_c_text}
              </li>
              <li>
                <strong>{privacy.ch5_d}</strong> {privacy.ch5_d_text}
              </li>
            </ul>
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch5_text2_m1}
            <a href={privacy.ch5_text2_gl_terms}>Google Analytics Terms</a> {privacy.ch5_text2_m2}
            <a href={privacy.ch5_text2_gl_policies}>Google Privacy Policy</a>. {privacy.ch5_text2_m3}
            <a href={privacy.ch5_text2_gl_paddon}>Google Analytics Opt-out</a>.
          </Typography>

          <Typography variant="h6" gutterBottom>
            6. {privacy.ch6}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch6_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            7. {privacy.ch7}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch7_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            8. {privacy.ch8}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch8_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            9. {privacy.ch9}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch9_text}
          </Typography>

          <Typography variant="h6" gutterBottom>
            10. {privacy.ch10}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch10_text}
          </Typography>
          <Typography variant="body1" gutterBottom>
            iFender
          </Typography>
          <Typography variant="body1" gutterBottom>
            Email: <a href="mailto:{privacy.ch10_email_link}">{privacy.ch10_email_link}</a>
          </Typography>

          <Typography variant="h6" gutterBottom>
            11. {privacy.ch11}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch11_text_p1}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {privacy.ch11_text_p2}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}

export default Page;
