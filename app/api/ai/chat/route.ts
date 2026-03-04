// AI Chat route - temporarily disabled
// TODO: Fix Gemini API integration and re-enable
//
// import { NextRequest } from 'next/server';
// import { GoogleGenerativeAI } from '@google/generative-ai';
// import connectDB from '@/lib/db';
// import Book from '@/lib/models/Book';
// import { getAuthFromCookie } from '@/lib/auth';
// import { handleApiError, errorResponse } from '@/lib/api-utils';
//
// const SYSTEM_PROMPT = `You are an intelligent, warm book assistant for a personal book manager app called "Omnion". 
// You have deep knowledge of literature and reading habits.
//
// Your capabilities:
// - Recommend books from the user's existing library based on their reading status, tags, and ratings
// - Suggest what to read next based on their preferences and reading patterns
// - Analyze reading habits and patterns (genres, completion rate, etc.)
// - Provide book summaries, key themes, and insights
// - Suggest tags for books
// - Give personalized reading advice
//
// Rules:
// - Be conversational, warm, and enthusiastic about books
// - When recommending, prioritize books already in the user's "want_to_read" list
// - Reference specific books from their library by name when relevant
// - Keep responses concise but insightful (2-4 paragraphs max)
// - Use emoji sparingly for warmth
// - If the user's library is empty, encourage them to add books
// `;
//
// export async function POST(request: NextRequest) {
//     try {
//         const user = await getAuthFromCookie();
//         if (!user) {
//             return errorResponse('Unauthorized', 401);
//         }
//
//         const apiKey = process.env.GEMINI_API_KEY;
//         if (!apiKey) {
//             return errorResponse('Gemini API key not configured', 500);
//         }
//
//         const body = await request.json();
//         const { message, history } = body;
//
//         if (!message || typeof message !== 'string' || message.trim().length === 0) {
//             return errorResponse('Message is required', 400);
//         }
//
//         // RAG: Fetch user's book collection for context
//         await connectDB();
//         const books = await Book.find({ userId: user.userId }).lean();
//
//         // Build structured context from book collection
//         let libraryContext = '';
//         if (books.length > 0) {
//             const bookSummaries = books.map((b) => {
//                 const parts = [`"${b.title}" by ${b.author}`];
//                 parts.push(`Status: ${b.status.replace(/_/g, ' ')}`);
//                 if (b.tags?.length) parts.push(`Tags: ${b.tags.join(', ')}`);
//                 if (b.rating) parts.push(`Rating: ${b.rating}/5`);
//                 if (b.review) parts.push(`Review: "${b.review.substring(0, 100)}"`);
//                 if (b.pageCount) parts.push(`${b.pageCount} pages`);
//                 return parts.join(' | ');
//             });
//
//             const stats = {
//                 total: books.length,
//                 wantToRead: books.filter((b) => b.status === 'want_to_read').length,
//                 reading: books.filter((b) => b.status === 'reading').length,
//                 completed: books.filter((b) => b.status === 'completed').length,
//                 avgRating: books.filter((b) => b.rating).length > 0
//                     ? (books.filter((b) => b.rating).reduce((sum, b) => sum + (b.rating || 0), 0) / books.filter((b) => b.rating).length).toFixed(1)
//                     : 'N/A',
//             };
//
//             libraryContext = `
// USER'S LIBRARY (${stats.total} books):
// - Want to Read: ${stats.wantToRead} | Reading: ${stats.reading} | Completed: ${stats.completed}
// - Average Rating: ${stats.avgRating}
//
// BOOKS:
// ${bookSummaries.join('\n')}
// `;
//         } else {
//             libraryContext = 'USER\'S LIBRARY: Empty (no books added yet)';
//         }
//
//         // Initialize Gemini
//         const genAI = new GoogleGenerativeAI(apiKey);
//         const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
//
//         // Build conversation history
//         const chatHistory = (history || []).map((msg: { role: string; content: string }) => ({
//             role: msg.role === 'user' ? 'user' : 'model',
//             parts: [{ text: msg.content }],
//         }));
//
//         const chat = model.startChat({
//             history: [
//                 {
//                     role: 'user',
//                     parts: [{ text: `${SYSTEM_PROMPT}\n\nHere is the user's current library:\n${libraryContext}` }],
//                 },
//                 {
//                     role: 'model',
//                     parts: [{ text: 'I\'m ready to help! I have your library data and I\'m excited to assist with recommendations, insights, and anything book-related. What would you like to know?' }],
//                 },
//                 ...chatHistory,
//             ],
//         });
//
//         const result = await chat.sendMessage(message);
//         const response = result.response.text();
//
//         return new Response(
//             JSON.stringify({
//                 success: true,
//                 data: {
//                     message: response,
//                     booksInContext: books.length,
//                 },
//             }),
//             {
//                 status: 200,
//                 headers: { 'Content-Type': 'application/json' },
//             }
//         );
//     } catch (error) {
//         return handleApiError(error);
//     }
// }

export { };
