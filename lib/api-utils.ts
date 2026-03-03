import { NextResponse } from 'next/server';
import { ApiResponse } from '@/types/api';

/**
 * API Error Handler - Centralized error handling for API routes
 */
export class ApiException extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiException';
  }
}

/**
 * Handle API errors and return consistent error responses
 */
export function handleApiError(error: unknown): NextResponse<ApiResponse> {
  console.error('API Error:', error);

  if (error instanceof ApiException) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.statusCode }
    );
  }

  if (error instanceof Error) {
    // Don't expose internal error messages in production
    const message = process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message;
    
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: false, error: 'Unknown error occurred' },
    { status: 500 }
  );
}

/**
 * Create a success response
 */
export function successResponse<T>(
  data: T,
  statusCode: number = 200
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    { success: true, data },
    { status: statusCode }
  );
}

/**
 * Create an error response
 */
export function errorResponse(
  message: string,
  statusCode: number = 400
): NextResponse<ApiResponse> {
  return NextResponse.json(
    { success: false, error: message },
    { status: statusCode }
  );
}

/**
 * Validate required fields in request body
 */
export function validateRequired(
  obj: Record<string, unknown>,
  requiredFields: string[]
): string | null {
  for (const field of requiredFields) {
    if (obj[field] === undefined || obj[field] === null || obj[field] === '') {
      return `${field} is required`;
    }
  }
  return null;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^\S+@\S+\.\S+$/;
  return emailRegex.test(email);
}
