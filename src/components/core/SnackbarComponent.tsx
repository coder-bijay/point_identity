import React from 'react';
import { Alert, Snackbar } from '@mui/material';

interface SnackbarComponentProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
}

export function SnackbarComponent({ message, type, onClose }: SnackbarComponentProps) {
  return message ? (
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
    >
      <Alert
        variant="filled"
        severity={type}
        sx={{
          width: '100%',
          mt: 2,

          '& .MuiAlert-icon': {
            color: 'white',
          },
          '& .MuiAlert-message': {
            color: 'white',
          },
          '& .MuiIconButton-root': {
            color: 'white',
          },
        }}
        onClose={onClose}
      >
        {message}
      </Alert>
    </Snackbar>
  ) : null;
}
