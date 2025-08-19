import { AxiosError } from 'axios';
import { UseFormSetError } from 'react-hook-form';

export const apiErrorHandler = (error: unknown, setError: UseFormSetError<any>): void => {
  if (error instanceof AxiosError) {
    // Handle Axios errors
    setError('root', {
      type: '400', // Custom error type
      message: error.response?.data.message || 'An error occurred',
    });
  } else {
    // Handle non-Axios errors
    setError('root', {
      type: '400', // Custom error type
      message: (error as Error).message, // Default error message
    });
  }
};
