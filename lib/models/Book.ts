import mongoose, { Schema, Document, Model } from 'mongoose';
import { IBookDocument, BookStatus } from '@/types/book';

const bookSchema = new Schema<IBookDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
      maxlength: [100, 'Author cannot exceed 100 characters'],
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (tags: string[]) => tags.every((tag) => tag.length <= 30),
        message: 'Each tag must be 30 characters or less',
      },
    },
    status: {
      type: String,
      enum: ['want_to_read', 'reading', 'completed'] as BookStatus[],
      default: 'want_to_read',
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
  },
  {
    timestamps: true,
  }
);

bookSchema.index({ userId: 1 });
bookSchema.index({ userId: 1, status: 1 });
bookSchema.index({ userId: 1, tags: 1 });

const Book = (mongoose.models.Book as Model<IBookDocument>) ||
  mongoose.model<IBookDocument>('Book', bookSchema);

export default Book;
