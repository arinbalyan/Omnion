import { NextRequest } from 'next/server';
import { searchGoogleBooks } from '@/lib/google-books';
import { getAuthFromCookie } from '@/lib/auth';
import { handleApiError, errorResponse, successResponse } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
    try {
        // Require authentication
        const user = await getAuthFromCookie();
        if (!user) {
            return errorResponse('Unauthorized', 401);
        }

        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');

        if (!query || query.trim().length < 2) {
            return errorResponse('Search query must be at least 2 characters', 400);
        }

        const results = await searchGoogleBooks(query.trim());

        return successResponse({ results });
    } catch (error) {
        return handleApiError(error);
    }
}
