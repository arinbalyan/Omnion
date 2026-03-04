import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie } from '@/lib/auth';
import { updateBookSchema } from '@/lib/validations';
import { handleApiError, errorResponse, successResponse } from '@/lib/api-utils';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check authentication
    const user = await getAuthFromCookie();
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    const { id } = await params;
    const body = await request.json();

    // Validate request body
    const validation = updateBookSchema.safeParse(body);

    if (!validation.success) {
      const errorMessage = validation.error.issues
        .map((e: { message: string }) => e.message)
        .join(', ');
      return errorResponse(errorMessage, 400);
    }

    await connectDB();

    const book = await Book.findOneAndUpdate(
      { _id: id, userId: user.userId },
      validation.data,
      { new: true }
    ).lean();

    if (!book) {
      return errorResponse('Book not found', 404);
    }

    return successResponse({ book });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check authentication
    const user = await getAuthFromCookie();
    if (!user) {
      return errorResponse('Unauthorized', 401);
    }

    const { id } = await params;

    await connectDB();

    const book = await Book.findOneAndDelete({ _id: id, userId: user.userId });

    if (!book) {
      return errorResponse('Book not found', 404);
    }

    return successResponse({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
