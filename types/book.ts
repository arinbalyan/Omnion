import mongoose from 'mongoose';

export type BookStatus = 'want_to_read' | 'reading' | 'completed';

export interface IBook {
  _id: mongoose.Types.ObjectId;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  userId: mongoose.Types.ObjectId;
  coverImage?: string;
  description?: string;
  pageCount?: number;
  isbn?: string;
  rating?: number;
  review?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookDocument extends IBook, mongoose.Document {
  _id: mongoose.Types.ObjectId;
}

export interface IBookModel extends mongoose.Model<IBookDocument> {
  findByUser(userId: string): Promise<IBookDocument[]>;
}

/** Google Books API search result (simplified) */
export interface GoogleBookResult {
  volumeId: string;
  title: string;
  authors: string[];
  description?: string;
  coverImage?: string;
  pageCount?: number;
  isbn?: string;
  publishedDate?: string;
  categories?: string[];
}
