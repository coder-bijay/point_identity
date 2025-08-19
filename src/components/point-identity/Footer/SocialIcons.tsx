import * as React from 'react';
import { Box, IconButton } from '@mui/material';
import { FacebookLogo as Facebook, LinkedinLogo as LinkedIn } from '@phosphor-icons/react/dist/ssr';

const SocialIcons: React.FC = () => {
  return (
    <Box display="flex" justifyContent="center">
      <IconButton href="https://www.facebook.com" target="_blank">
        <Facebook size={32} weight="bold" color="#fff" />
      </IconButton>
      <IconButton href="https://www.linkedin.com" target="_blank">
        <LinkedIn size={32} weight="bold" color="#fff" />
      </IconButton>
    </Box>
  );
};

export default SocialIcons;
