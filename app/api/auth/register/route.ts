import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // Validation
    if (!name || !email || !password) {
      return createAuthResponse(
        { error: 'Name, email, and password are required' },
        400
      );
    }

    if (password.length < 6) {
      return createAuthResponse(
        { error: 'Password must be at least 6 characters' },
        400
      );
    }

    await connectDB();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return createAuthResponse(
        { error: 'Email already registered' },
        400
      );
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
    console.error('Register error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
