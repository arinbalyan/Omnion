import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie, createAuthResponse } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const tag = searchParams.get('tag');

    await connectDB();

    const query: Record<string, unknown> = { userId: user.userId };

    if (status) {
      query.status = status;
    }

    if (tag) {
      query.tags = tag;
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    return createAuthResponse({ books });
  } catch (error) {
    console.error('Get books error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { title, author, tags, status } = await request.json();

    // Validation
    if (!title || !author) {
      return createAuthResponse(
        { error: 'Title and author are required' },
        400
      );
    }

    await connectDB();

    const book = await Book.create({
      title,
      author,
      tags: tags || [],
      status: status || 'want_to_read',
      userId: user.userId,
    });

    return createAuthResponse({ book }, 201);
  } catch (error) {
    console.error('Create book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
