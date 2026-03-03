import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import { handleApiError, errorResponse } from '@/lib/api-utils';

export async function POST(request: Request) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validation = loginSchema.safeParse(body);
    
    if (!validation.success) {
      const errorMessage = validation.error.issues
        .map((e: { message: string }) => e.message)
        .join(', ');
      return errorResponse(errorMessage, 400);
    }

    const { email, password } = validation.data;

    await connectDB();

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse('Invalid email or password', 401);
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return errorResponse('Invalid email or password', 401);
    }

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
