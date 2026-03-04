import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend, FiMinus, FiZap } from 'react-icons/fi';

const QUICK_REPLIES = [
    'How does AI scoring work?',
    'Pricing plans',
    'Upload resume guide',
    'Contact support',
];

const BOT_REPLIES = {
    'How does AI scoring work?': 'Our AI analyzes your resume against real ATS parsing logic and the specific job description. It gives a score (0-100) across keyword match, formatting clarity, skill alignment, and experience relevance.',
    'Pricing plans': 'We offer a Free plan (5 analyses/mo), Pro at $19/mo (unlimited), and Enterprise with custom pricing. Visit our pricing page for full details!',
    'Upload resume guide': 'Go to Dashboard → Upload Resume. Paste the job URL or description, then upload your PDF or DOCX. Results appear in under 30 seconds!',
    'Contact support': 'You can reach our support team at support@hiresense.ai or use the Contact page. We typically respond within a few hours.',
};

const getReply = (text) => {
    for (const [key, reply] of Object.entries(BOT_REPLIES)) {
        if (text.toLowerCase().includes(key.toLowerCase().split(' ')[0])) return reply;
    }
    return "Thanks for reaching out! I'm the HireSense AI assistant. I can help with questions about scoring, pricing, or resume uploads. Try one of the quick options below, or visit our Help Center for detailed guides.";
};

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "👋 Hi! I'm the HireSense AI assistant. How can I help you today?", isBot: true },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping, isOpen]);

    const sendMessage = (text) => {
        if (!text.trim()) return;
        setMessages((p) => [...p, { id: Date.now(), text, isBot: false }]);
        setInput('');
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages((p) => [...p, { id: Date.now() + 1, text: getReply(text), isBot: true }]);
        }, 1200);
    };

    const handleSubmit = (e) => { e.preventDefault(); sendMessage(input); };

    return (
        <>
            {/* Toggle button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        key="fab"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        onClick={() => setIsOpen(true)}
                        style={{
                            position: 'fixed', bottom: 24, right: 24, zIndex: 90,
                            width: 56, height: 56,
                            background: 'var(--color-primary)',
                            border: 'none',
                            borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 8px 24px rgba(37,99,235,0.4)',
                            color: 'white',
                            transition: 'transform 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        aria-label="Open chat"
                    >
                        <FiMessageCircle size={24} />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="chat"
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        style={{
                            position: 'fixed', bottom: 24, right: 24, zIndex: 90,
                            width: 'min(360px, calc(100vw - 32px))',
                            height: 'min(520px, calc(100dvh - 48px))',
                            background: 'var(--color-card)',
                            border: '1px solid var(--color-border)',
                            borderRadius: '1.125rem',
                            boxShadow: '0 32px 64px rgba(0,0,0,0.18)',
                            display: 'flex', flexDirection: 'column',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: '1rem 1rem',
                            background: 'var(--color-primary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            flexShrink: 0,
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                                <div style={{
                                    width: 34, height: 34, borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.15)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <FiZap size={16} style={{ color: 'white' }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white', margin: 0 }}>HireSense Assistant</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80' }} />
                                        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', margin: 0 }}>Online · Replies instantly</p>
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.25rem' }}>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    style={{ width: 28, height: 28, background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '0.4rem', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <FiMinus size={14} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    style={{ width: 28, height: 28, background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '0.4rem', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <FiX size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div style={{
                            flex: 1, overflowY: 'auto',
                            padding: '1rem',
                            display: 'flex', flexDirection: 'column', gap: '0.75rem',
                            background: 'var(--color-subtle)',
                        }}>
                            {messages.map((msg) => (
                                <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isBot ? 'flex-start' : 'flex-end' }}>
                                    <div style={{
                                        maxWidth: '82%',
                                        padding: '0.625rem 0.875rem',
                                        borderRadius: msg.isBot ? '0.125rem 1rem 1rem 1rem' : '1rem 0.125rem 1rem 1rem',
                                        fontSize: '0.875rem',
                                        lineHeight: 1.55,
                                        background: msg.isBot ? 'var(--color-card)' : 'var(--color-primary)',
                                        color: msg.isBot ? 'var(--color-fg)' : 'white',
                                        border: msg.isBot ? '1px solid var(--color-border)' : 'none',
                                        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                                    }}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}

                            {/* Typing dots */}
                            {isTyping && (
                                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                    <div style={{
                                        padding: '0.75rem 1rem',
                                        background: 'var(--color-card)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '0.125rem 1rem 1rem 1rem',
                                        display: 'flex', gap: '0.375rem', alignItems: 'center',
                                    }}>
                                        {[0, 0.2, 0.4].map((delay, i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ y: [0, -5, 0] }}
                                                transition={{ duration: 0.6, repeat: Infinity, delay }}
                                                style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--color-muted)' }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quick replies — shown only after first message */}
                            {messages.length <= 1 && !isTyping && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginTop: '0.5rem' }}>
                                    {QUICK_REPLIES.map((q) => (
                                        <button
                                            key={q}
                                            onClick={() => sendMessage(q)}
                                            style={{
                                                textAlign: 'left',
                                                padding: '0.5rem 0.875rem',
                                                background: 'var(--color-card)',
                                                border: '1px solid var(--color-border)',
                                                borderRadius: '0.625rem',
                                                fontSize: '0.8rem', fontWeight: 500,
                                                color: 'var(--color-primary)',
                                                cursor: 'pointer',
                                                transition: 'background 0.15s ease',
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-subtle)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--color-card)'}
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} style={{
                            padding: '0.875rem',
                            background: 'var(--color-card)',
                            borderTop: '1px solid var(--color-border)',
                            display: 'flex', gap: '0.5rem',
                            flexShrink: 0,
                        }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask something…"
                                style={{
                                    flex: 1,
                                    padding: '0.625rem 1rem',
                                    background: 'var(--color-subtle)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '0.75rem',
                                    fontSize: '0.875rem',
                                    color: 'var(--color-fg)',
                                    outline: 'none',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'var(--color-primary)';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.12)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'var(--color-border)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                style={{
                                    width: 40, height: 40,
                                    background: input.trim() ? 'var(--color-primary)' : 'var(--color-subtle)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '0.75rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: input.trim() ? 'pointer' : 'not-allowed',
                                    color: input.trim() ? 'white' : 'var(--color-muted)',
                                    transition: 'background 0.15s ease',
                                    flexShrink: 0,
                                }}
                            >
                                <FiSend size={15} style={{ marginLeft: 1 }} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
