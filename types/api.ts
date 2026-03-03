// API Response Types for consistent frontend integration

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface ApiError {
  error: string;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Auth Types
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

// Book Types
export interface CreateBookRequest {
  title: string;
  author: string;
  tags?: string[];
  status?: 'want_to_read' | 'reading' | 'completed';
}

export interface UpdateBookRequest {
  title?: string;
  author?: string;
  tags?: string[];
  status?: 'want_to_read' | 'reading' | 'completed';
}

export interface BookResponse {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  status: 'want_to_read' | 'reading' | 'completed';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface BooksListResponse {
  books: BookResponse[];
  total: number;
}

// Filter Types
export interface BookFilters {
  status?: 'want_to_read' | 'reading' | 'completed';
  tag?: string;
  search?: string;
}
