import { z } from 'zod';

/**
 * Validation Schemas using Zod
 */

// Auth Validation Schemas
export const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(50, 'Name cannot exceed 50 characters')
    .trim(),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email')
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password cannot exceed 100 characters'),
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email')
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(1, 'Password is required'),
});

// Book Validation Schemas
export const createBookSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  author: z
    .string()
    .min(1, 'Author is required')
    .max(100, 'Author cannot exceed 100 characters')
    .trim(),
  tags: z
    .array(z.string().max(30, 'Each tag must be 30 characters or less'))
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
  status: z
    .enum(['want_to_read', 'reading', 'completed'])
    .optional()
    .default('want_to_read'),
  coverImage: z.string().url().optional(),
  description: z.string().max(5000).optional(),
  pageCount: z.number().int().positive().optional(),
  isbn: z.string().max(20).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  review: z.string().max(2000).optional(),
});

export const updateBookSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title cannot exceed 200 characters')
    .trim()
    .optional(),
  author: z
    .string()
    .min(1, 'Author is required')
    .max(100, 'Author cannot exceed 100 characters')
    .trim()
    .optional(),
  tags: z
    .array(z.string().max(30, 'Each tag must be 30 characters or less'))
    .max(10, 'Cannot have more than 10 tags')
    .optional(),
  status: z
    .enum(['want_to_read', 'reading', 'completed'])
    .optional(),
  coverImage: z.string().url().optional(),
  description: z.string().max(5000).optional(),
  pageCount: z.number().int().positive().optional(),
  isbn: z.string().max(20).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  review: z.string().max(2000).optional(),
});

// Query Parameter Schemas
export const bookQuerySchema = z.object({
  status: z.enum(['want_to_read', 'reading', 'completed']).optional(),
  tag: z.string().optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
});

// Type Exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
export type BookQuery = z.infer<typeof bookQuerySchema>;
