import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie } from '@/lib/auth';
import { registerSchema } from '@/lib/validations';
import { handleApiError, errorResponse, successResponse } from '@/lib/api-utils';

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validation = registerSchema.safeParse(body);
    
    if (!validation.success) {
      const errorMessage = validation.error.issues
        .map((e: { message: string }) => e.message)
        .join(', ');
      return errorResponse(errorMessage, 400);
    }

    const { name, email, password } = validation.data;

    await connectDB();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse('Email already registered', 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Create token
    const token = await createToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return setAuthCookie(token);
  } catch (error) {
    return handleApiError(error);
  }
}
