import * as React from 'react';
import Link from 'next/link';
import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { paths } from '@/paths';

const StyledLink = styled(Link)({
  textDecoration: 'none',
  cursor: 'pointer',
  color: 'black',
  '&:hover': {
    color: 'black',
  },
});

interface FooterBarProps {
  general: Record<string, string>;
}

const FooterBar: React.FC<FooterBarProps> = ({ general }) => {
  return (
    <Box p={2}>
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
        disableGutters
      >
        <Typography variant="body2">© 2025 Point Identity SAS | {general.all_rights}</Typography>
        <Typography variant="body2">
          <StyledLink href={paths.toc} target="_blank">
            {general.terms_label}
          </StyledLink>{' '}
          |{' '}
          <StyledLink href={paths.privacyPolicy} target="_blank">
            {general.privacy_label}
          </StyledLink>
        </Typography>
      </Container>
    </Box>
  );
};

export default FooterBar;
