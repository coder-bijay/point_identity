import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { apiRoutes } from '@/app/api/api.routes';

import { publicAxiosInstance } from '../axios';
import { logger } from '../default-logger';

/**
 * Handles user sign-out by calling the sign-out API and redirecting to the home page.
 * @param router - The Next.js router instance.
 */
export const handleSignOut = async (router: AppRouterInstance): Promise<void> => {
  try {
    // Call the sign-out API
    await publicAxiosInstance.get(apiRoutes.auth.signout);

    // Redirect to the home page
    router.push('/');
    router.refresh(); // Refresh the page to ensure the state is updated
  } catch (err) {
    logger.error('Sign out error', err);
  }
};
