import { GoogleBookResult } from '@/types/book';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

/**
 * Search Google Books API by query string.
 * Works without an API key (limited to 100 req/day) or with one (1000 req/day).
 */
export async function searchGoogleBooks(
    query: string,
    maxResults = 8
): Promise<GoogleBookResult[]> {
    const params = new URLSearchParams({
        q: query,
        maxResults: String(maxResults),
        printType: 'books',
        orderBy: 'relevance',
    });

    const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
    if (apiKey) {
        params.set('key', apiKey);
    }

    const res = await fetch(`${GOOGLE_BOOKS_API}?${params}`);

    if (!res.ok) {
        throw new Error(`Google Books API error: ${res.status}`);
    }

    const data = await res.json();

    if (!data.items || !Array.isArray(data.items)) {
        return [];
    }

    return data.items.map((item: Record<string, unknown>) => {
        const info = item.volumeInfo as Record<string, unknown> | undefined;
        if (!info) {
            return {
                volumeId: item.id as string,
                title: 'Unknown',
                authors: [],
            };
        }

        // Extract ISBN-13, falling back to ISBN-10
        const identifiers = (info.industryIdentifiers as Array<{ type: string; identifier: string }>) || [];
        const isbn13 = identifiers.find((id) => id.type === 'ISBN_13');
        const isbn10 = identifiers.find((id) => id.type === 'ISBN_10');
        const isbn = isbn13?.identifier || isbn10?.identifier;

        // Prefer larger cover images
        const imageLinks = info.imageLinks as Record<string, string> | undefined;
        const coverImage =
            imageLinks?.thumbnail?.replace('http://', 'https://') ||
            imageLinks?.smallThumbnail?.replace('http://', 'https://') ||
            undefined;

        return {
            volumeId: item.id as string,
            title: (info.title as string) || 'Unknown',
            authors: (info.authors as string[]) || [],
            description: info.description as string | undefined,
            coverImage,
            pageCount: info.pageCount as number | undefined,
            isbn,
            publishedDate: info.publishedDate as string | undefined,
            categories: (info.categories as string[]) || [],
        } satisfies GoogleBookResult;
    });
}
