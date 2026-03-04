// AI Chat Panel - temporarily disabled
// TODO: Fix Gemini API integration and re-enable this component
//
// 'use client';
//
// import { useState, useRef, useEffect } from 'react';
//
// interface ChatMessage {
//     role: 'user' | 'assistant';
//     content: string;
// }
//
// const SUGGESTED_PROMPTS = [
//     '📚 What should I read next?',
//     '📊 Analyze my reading habits',
//     '🏷️ Suggest tags for my books',
//     '🌟 Which books did I rate highest?',
// ];
//
// export default function AIChatPanel() {
//     const [isOpen, setIsOpen] = useState(false);
//     const [messages, setMessages] = useState<ChatMessage[]>([]);
//     const [inputValue, setInputValue] = useState('');
//     const [isLoading, setIsLoading] = useState(false);
//     const messagesEndRef = useRef<HTMLDivElement>(null);
//     const inputRef = useRef<HTMLInputElement>(null);
//
//     useEffect(() => {
//         messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//     }, [messages]);
//
//     useEffect(() => {
//         if (isOpen && inputRef.current) {
//             inputRef.current.focus();
//         }
//     }, [isOpen]);
//
//     const sendMessage = async (content: string) => {
//         if (!content.trim() || isLoading) return;
//
//         const userMessage: ChatMessage = { role: 'user', content: content.trim() };
//         setMessages((prev) => [...prev, userMessage]);
//         setInputValue('');
//         setIsLoading(true);
//
//         try {
//             const res = await fetch('/api/ai/chat', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({
//                     message: content.trim(),
//                     history: messages,
//                 }),
//             });
//
//             const data = await res.json();
//
//             if (res.ok && data.data?.message) {
//                 setMessages((prev) => [
//                     ...prev,
//                     { role: 'assistant', content: data.data.message },
//                 ]);
//             } else {
//                 setMessages((prev) => [
//                     ...prev,
//                     {
//                         role: 'assistant',
//                         content: data.error || 'Sorry, I couldn\'t process that. Please try again.',
//                     },
//                 ]);
//             }
//         } catch {
//             setMessages((prev) => [
//                 ...prev,
//                 {
//                     role: 'assistant',
//                     content: 'Connection error. Please check your internet and try again.',
//                 },
//             ]);
//         } finally {
//             setIsLoading(false);
//         }
//     };
//
//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         sendMessage(inputValue);
//     };
//
//     return (
//         <>
//             {/* Floating trigger button */}
//             <button
//                 onClick={() => setIsOpen(!isOpen)}
//                 style={{
//                     position: 'fixed',
//                     bottom: '1.5rem',
//                     right: '1.5rem',
//                     zIndex: 50,
//                     width: '3.5rem',
//                     height: '3.5rem',
//                     borderRadius: '50%',
//                     background: 'linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 100%)',
//                     color: '#fff',
//                     border: 'none',
//                     cursor: 'pointer',
//                     boxShadow: '0 4px 20px rgba(200, 131, 10, 0.4)',
//                     fontSize: '1.5rem',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     transition: 'transform 0.2s, box-shadow 0.2s',
//                     transform: isOpen ? 'scale(0.9) rotate(45deg)' : 'scale(1)',
//                 }}
//                 onMouseEnter={(e) => {
//                     if (!isOpen) (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)';
//                 }}
//                 onMouseLeave={(e) => {
//                     (e.currentTarget as HTMLElement).style.transform = isOpen ? 'scale(0.9) rotate(45deg)' : 'scale(1)';
//                 }}
//                 aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
//             >
//                 {isOpen ? '✕' : '✦'}
//             </button>
//
//             {/* Chat panel */}
//             {isOpen && (
//                 <div style={{ ... }}>
//                     {/* Header, Messages, Input - all commented out */}
//                 </div>
//             )}
//         </>
//     );
// }

export { };
