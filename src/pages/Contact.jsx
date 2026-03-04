import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend, FiPlus, FiMinus } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
});

const FAQS = [
    { q: 'How accurate is the AI scoring vs real ATS?', a: 'Our model is trained on data from top ATS platforms including Greenhouse, Workday, and Lever. It replicates their parsing and keyword-matching logic with 95%+ accuracy on benchmark tests.' },
    { q: 'Is my resume data secure and private?', a: 'Yes. We use AES-256 encryption for all stored resumes. We never sell, share, or use your data to train models without explicit consent. You can delete your data at any time.' },
    { q: 'Can I cancel my Pro subscription anytime?', a: 'Absolutely. Cancel any time from your billing settings. You retain Pro access until the end of your billing period — no questions asked.' },
    { q: 'Do you offer enterprise or team plans?', a: 'Yes! For teams of 10+ recruiters or high-volume API access, contact our sales team using the form on the left for a custom quote and demo.' },
    { q: 'What file formats are supported?', a: 'We support PDF, DOCX, and DOC formats. PDF is recommended for the most accurate parsing results.' },
];

const CONTACT_INFO = [
    { icon: FiMail, label: 'Email', lines: ['support@hiresense.ai', 'sales@hiresense.ai'] },
    { icon: FiMapPin, label: 'Address', lines: ['100 Tech Hub Blvd, Suite 300', 'San Francisco, CA 94105'] },
    { icon: FiPhone, label: 'Phone', lines: ['+1 (800) 123-4567', 'Mon–Fri, 9am–6pm PST'] },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);

    const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSent(true);
        }, 1400);
    };

    return (
        <main style={{ background: 'var(--color-bg)', paddingTop: '3rem', paddingBottom: '5rem' }}>
            <div className="container-app">

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <motion.h1 {...fadeUp(0)} style={{
                        fontSize: 'clamp(2rem, 5vw, 3rem)',
                        fontWeight: 900, color: 'var(--color-fg)',
                        letterSpacing: '-0.03em', marginBottom: '0.875rem',
                    }}>
                        Get in touch
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', color: 'var(--color-muted)', maxWidth: 500, margin: '0 auto' }}>
                        Have a question, problem, or partnership idea? We're here for you.
                    </motion.p>
                </div>

                {/* Two-column layout */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    alignItems: 'start',
                }}>

                    {/* ── LEFT: Contact Form ── */}
                    <motion.div {...fadeUp(0)} className="card" style={{ padding: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '1.5rem' }}>Send us a message</h2>

                        {sent ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    padding: '2.5rem',
                                    background: 'rgba(22,163,74,0.07)',
                                    border: '1px solid rgba(22,163,74,0.2)',
                                    borderRadius: '0.75rem',
                                    textAlign: 'center',
                                }}
                            >
                                <div style={{
                                    width: 56, height: 56, borderRadius: '50%',
                                    background: '#16A34A',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                }}>
                                    <FiSend size={24} style={{ color: 'white' }} />
                                </div>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Message sent!</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', marginBottom: '1.5rem' }}>We'll get back to you within 24 hours.</p>
                                <button
                                    onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                                    className="btn-secondary"
                                    style={{ fontSize: '0.875rem', padding: '0.625rem 1.25rem' }}
                                >
                                    Send another
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Full Name</label>
                                        <input name="name" required value={form.name} onChange={handleChange} placeholder="John Doe" className="input-field" />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Email</label>
                                        <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className="input-field" />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Subject</label>
                                    <input name="subject" required value={form.subject} onChange={handleChange} placeholder="How can we help?" className="input-field" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Message</label>
                                    <textarea
                                        name="message" required rows={5} value={form.message} onChange={handleChange}
                                        placeholder="Describe your question in detail..."
                                        className="input-field"
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                                <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    {loading ? (
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{
                                                width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)',
                                                borderTopColor: 'white', borderRadius: '50%',
                                                display: 'inline-block',
                                                animation: 'spin 0.7s linear infinite',
                                            }} />
                                            Sending…
                                        </span>
                                    ) : (
                                        <><FiSend size={15} /> Send message</>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* ── RIGHT: Info + FAQ ── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Contact info card */}
                        <motion.div {...fadeUp(0.1)} className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.25rem' }}>Contact information</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {CONTACT_INFO.map(({ icon: Icon, label, lines }) => (
                                    <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                        <div style={{
                                            width: 40, height: 40, borderRadius: '0.625rem',
                                            background: 'rgba(37,99,235,0.08)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0, color: 'var(--color-primary)',
                                        }}>
                                            <Icon size={18} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</p>
                                            {lines.map((l, i) => <p key={i} style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>{l}</p>)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* FAQ Accordion */}
                        <motion.div {...fadeUp(0.2)} className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.25rem' }}>Frequently asked questions</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {FAQS.map((faq, i) => (
                                    <div key={i} style={{
                                        border: `1px solid ${openFaq === i ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                        borderRadius: '0.625rem',
                                        overflow: 'hidden',
                                        transition: 'border-color 0.2s ease',
                                    }}>
                                        <button
                                            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                            style={{
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                width: '100%', padding: '0.875rem 1rem',
                                                background: 'transparent', border: 'none', cursor: 'pointer',
                                                textAlign: 'left',
                                            }}
                                        >
                                            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-fg)', paddingRight: '0.5rem' }}>{faq.q}</span>
                                            <span style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
                                                {openFaq === i ? <FiMinus size={16} /> : <FiPlus size={16} />}
                                            </span>
                                        </button>
                                        <AnimatePresence initial={false}>
                                            {openFaq === i && (
                                                <motion.div
                                                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                                                    transition={{ duration: 0.25 }}
                                                    style={{ overflow: 'hidden' }}
                                                >
                                                    <div style={{
                                                        padding: '0 1rem 1rem',
                                                        fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)',
                                                        borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem',
                                                    }}>
                                                        {faq.a}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
        </main>
    );
}
