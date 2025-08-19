import React from 'react';
import { Stack, Typography } from '@mui/material';

interface ComingSoonProps {
  description?: string;
  title: string;
}

function ComingSoon(props: ComingSoonProps) {
  const { description, title } = props;
  return (
    <Stack width="100%" height="100%" alignItems="center" justifyContent="center" p="10rem">
      <img src="/assets/coming_soon.svg" alt="coming soon" width="480" />
      <Typography variant="h3" mt="2rem">
        {title}
      </Typography>
      <Typography mt="0.5rem">{description}</Typography>
    </Stack>
  );
}

export default ComingSoon;
