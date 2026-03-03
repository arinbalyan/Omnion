import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie, createAuthResponse } from '@/lib/auth';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { id } = await params;
    const body = await request.json();

    await connectDB();

    const book = await Book.findOneAndUpdate(
      { _id: id, userId: user.userId },
      body,
      { new: true }
    );

    if (!book) {
      return createAuthResponse({ error: 'Book not found' }, 404);
    }

    return createAuthResponse({ book });
  } catch (error) {
    console.error('Update book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { id } = await params;

    await connectDB();

    const book = await Book.findOneAndDelete({ _id: id, userId: user.userId });

    if (!book) {
      return createAuthResponse({ error: 'Book not found' }, 404);
    }

    return createAuthResponse({ success: true });
  } catch (error) {
    console.error('Delete book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
