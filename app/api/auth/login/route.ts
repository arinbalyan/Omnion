import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return createAuthResponse(
        { error: 'Email and password are required' },
        400
      );
    }

    await connectDB();

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return createAuthResponse(
        { error: 'Invalid email or password' },
        401
      );
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return createAuthResponse(
        { error: 'Invalid email or password' },
        401
      );
    }

    // Create token
    const token = await createToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return setAuthCookie(token);
  } catch (error) {
    console.error('Login error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
