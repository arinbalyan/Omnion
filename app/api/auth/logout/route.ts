import { clearAuthCookie } from '@/lib/auth';
import { handleApiError } from '@/lib/api-utils';

export async function POST() {
  try {
    return clearAuthCookie();
  } catch (error) {
    return handleApiError(error);
  }
}
