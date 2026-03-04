'use client';

import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

const SUGGESTED_PROMPTS = [
    '📚 What should I read next?',
    '📊 Analyze my reading habits',
    '🏷️ Suggest tags for my books',
    '🌟 Which books did I rate highest?',
];

export default function AIChatPanel() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const sendMessage = async (content: string) => {
        if (!content.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', content: content.trim() };
        setMessages((prev) => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: content.trim(),
                    history: messages,
                }),
            });

            const data = await res.json();

            if (res.ok && data.data?.message) {
                setMessages((prev) => [
                    ...prev,
                    { role: 'assistant', content: data.data.message },
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: 'assistant',
                        content: data.error || 'Sorry, I couldn\'t process that. Please try again.',
                    },
                ]);
            }
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    role: 'assistant',
                    content: 'Connection error. Please check your internet and try again.',
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(inputValue);
    };

    return (
        <>
            {/* Floating trigger button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '1.5rem',
                    right: '1.5rem',
                    zIndex: 50,
                    width: '3.5rem',
                    height: '3.5rem',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 100%)',
                    color: '#fff',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(200, 131, 10, 0.4)',
                    fontSize: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    transform: isOpen ? 'scale(0.9) rotate(45deg)' : 'scale(1)',
                }}
                onMouseEnter={(e) => {
                    if (!isOpen) (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)';
                }}
                onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = isOpen ? 'scale(0.9) rotate(45deg)' : 'scale(1)';
                }}
                aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
            >
                {isOpen ? '✕' : '✦'}
            </button>

            {/* Chat panel */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: '5.5rem',
                        right: '1.5rem',
                        zIndex: 50,
                        width: 'min(24rem, calc(100vw - 2rem))',
                        height: 'min(32rem, calc(100vh - 8rem))',
                        background: 'var(--card-bg)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-xl)',
                        border: '1px solid var(--card-border)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        animation: 'scaleIn 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                        fontFamily: 'var(--font-body)',
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            padding: '1rem 1.25rem',
                            borderBottom: '1px solid var(--card-border)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.625rem',
                            flexShrink: 0,
                        }}
                    >
                        <div
                            style={{
                                width: '2rem',
                                height: '2rem',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.875rem',
                                flexShrink: 0,
                            }}
                        >
                            ✦
                        </div>
                        <div>
                            <p
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 600,
                                    fontSize: '0.9375rem',
                                    color: 'var(--navy)',
                                    lineHeight: 1.2,
                                }}
                            >
                                Book Assistant
                            </p>
                            <p style={{ fontSize: '0.6875rem', color: 'var(--muted)', lineHeight: 1 }}>
                                Powered by Gemini AI
                            </p>
                        </div>
                    </div>

                    {/* Messages area */}
                    <div
                        style={{
                            flex: 1,
                            overflowY: 'auto',
                            padding: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem',
                        }}
                    >
                        {messages.length === 0 ? (
                            /* Welcome + suggestions */
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div
                                    style={{
                                        textAlign: 'center',
                                        padding: '1rem 0.5rem',
                                    }}
                                >
                                    <p
                                        style={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: '1.125rem',
                                            fontWeight: 600,
                                            color: 'var(--navy)',
                                            marginBottom: '0.375rem',
                                        }}
                                    >
                                        Hello! 📖
                                    </p>
                                    <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                                        I&apos;m your personal book assistant. Ask me anything about your reading
                                        collection!
                                    </p>
                                </div>

                                {/* Quick prompts */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                    {SUGGESTED_PROMPTS.map((prompt) => (
                                        <button
                                            key={prompt}
                                            type="button"
                                            onClick={() => sendMessage(prompt)}
                                            style={{
                                                background: 'var(--input-bg)',
                                                border: '1px solid var(--card-border)',
                                                borderRadius: 'var(--radius-sm)',
                                                padding: '0.5rem 0.75rem',
                                                fontSize: '0.8125rem',
                                                color: 'var(--navy)',
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                fontFamily: 'var(--font-body)',
                                                transition: 'background 0.15s, border-color 0.15s',
                                            }}
                                            onMouseEnter={(e) => {
                                                (e.currentTarget as HTMLElement).style.background = 'var(--amber-pale)';
                                                (e.currentTarget as HTMLElement).style.borderColor = 'var(--amber)';
                                            }}
                                            onMouseLeave={(e) => {
                                                (e.currentTarget as HTMLElement).style.background = 'var(--input-bg)';
                                                (e.currentTarget as HTMLElement).style.borderColor = 'var(--card-border)';
                                            }}
                                        >
                                            {prompt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            /* Message bubbles */
                            messages.map((msg, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex',
                                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                    }}
                                >
                                    <div
                                        style={{
                                            maxWidth: '85%',
                                            padding: '0.625rem 0.875rem',
                                            borderRadius:
                                                msg.role === 'user'
                                                    ? 'var(--radius-md) var(--radius-md) var(--radius-xs) var(--radius-md)'
                                                    : 'var(--radius-md) var(--radius-md) var(--radius-md) var(--radius-xs)',
                                            background:
                                                msg.role === 'user'
                                                    ? 'linear-gradient(135deg, var(--amber), var(--amber-light))'
                                                    : 'var(--input-bg)',
                                            color: msg.role === 'user' ? '#fff' : 'var(--foreground)',
                                            fontSize: '0.8125rem',
                                            lineHeight: 1.6,
                                            whiteSpace: 'pre-wrap',
                                            wordBreak: 'break-word',
                                        }}
                                    >
                                        {msg.content}
                                    </div>
                                </div>
                            ))
                        )}

                        {/* Typing indicator */}
                        {isLoading && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                <div
                                    style={{
                                        padding: '0.625rem 1rem',
                                        borderRadius: 'var(--radius-md) var(--radius-md) var(--radius-md) var(--radius-xs)',
                                        background: 'var(--input-bg)',
                                        display: 'flex',
                                        gap: '0.25rem',
                                        alignItems: 'center',
                                    }}
                                >
                                    {[0, 1, 2].map((dot) => (
                                        <span
                                            key={dot}
                                            className="animate-shimmer"
                                            style={{
                                                width: '0.375rem',
                                                height: '0.375rem',
                                                borderRadius: '50%',
                                                background: 'var(--muted)',
                                                display: 'inline-block',
                                                animationDelay: `${dot * 0.2}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={handleSubmit}
                        style={{
                            padding: '0.75rem 1rem',
                            borderTop: '1px solid var(--card-border)',
                            display: 'flex',
                            gap: '0.5rem',
                            flexShrink: 0,
                        }}
                    >
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask about your books…"
                            className="input-base"
                            style={{ flex: 1, fontSize: '0.8125rem', padding: '0.5rem 0.75rem' }}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !inputValue.trim()}
                            style={{
                                background: inputValue.trim() && !isLoading
                                    ? 'linear-gradient(135deg, var(--amber), var(--amber-light))'
                                    : 'var(--cream-dark)',
                                color: inputValue.trim() && !isLoading ? '#fff' : 'var(--muted-light)',
                                border: 'none',
                                borderRadius: 'var(--radius-sm)',
                                padding: '0.5rem 0.875rem',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: inputValue.trim() && !isLoading ? 'pointer' : 'not-allowed',
                                transition: 'all 0.15s',
                                fontFamily: 'var(--font-body)',
                                flexShrink: 0,
                            }}
                        >
                            →
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}
