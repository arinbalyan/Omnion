import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie } from '@/lib/auth';
import { createBookSchema, bookQuerySchema } from '@/lib/validations';
import { handleApiError, errorResponse, successResponse } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const user = await getAuthFromCookie();
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    // Parse and validate query parameters
    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams);
    const queryValidation = bookQuerySchema.safeParse(queryParams);

    if (!queryValidation.success) {
      const errorMessage = queryValidation.error.issues
        .map((e: { message: string }) => e.message)
        .join(', ');
      return errorResponse(errorMessage, 400);
    }

    const { status, tag } = queryValidation.data;

    await connectDB();

    // Build query
    const query: Record<string, unknown> = { userId: user.userId };

    if (status) {
      query.status = status;
    }

    if (tag) {
      query.tags = tag;
    }

    const books = await Book.find(query)
      .sort({ createdAt: -1 })
      .select('title author tags status coverImage pageCount rating review createdAt')
      .lean();

    return successResponse({
      books,
      total: books.length
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const user = await getAuthFromCookie();
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = createBookSchema.safeParse(body);

    if (!validation.success) {
      const errorMessage = validation.error.issues
        .map((e: { message: string }) => e.message)
        .join(', ');
      return errorResponse(errorMessage, 400);
    }

    const { title, author, tags, status, coverImage, description, pageCount, isbn, rating, review } = validation.data;

    await connectDB();

    const book = await Book.create({
      title,
      author,
      tags: tags || [],
      status: status || 'want_to_read',
      userId: user.userId,
      ...(coverImage && { coverImage }),
      ...(description && { description }),
      ...(pageCount && { pageCount }),
      ...(isbn && { isbn }),
      ...(rating && { rating }),
      ...(review && { review }),
    });

    return successResponse({ book }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
