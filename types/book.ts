import mongoose from 'mongoose';

export type BookStatus = 'want_to_read' | 'reading' | 'completed';

export interface IBook {
  _id: mongoose.Types.ObjectId;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookDocument extends IBook, mongoose.Document {
  _id: mongoose.Types.ObjectId;
}

export interface IBookModel extends mongoose.Model<IBookDocument> {
  findByUser(userId: string): Promise<IBookDocument[]>;
}
