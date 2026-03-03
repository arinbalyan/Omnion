import { clearAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST() {
  try {
    return clearAuthCookie();
  } catch (error) {
    console.error('Logout error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
