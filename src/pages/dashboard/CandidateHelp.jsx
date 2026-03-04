import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHelpCircle, FiSearch, FiChevronDown, FiMessageCircle } from 'react-icons/fi';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

const FAQS = [
    { q: "How does the AI scoring work?", a: "Our Gemini-powered AI analyzes your resume against the provided job description. It scores based on keyword match, experience relevance, and formatting clarity. For maximum scores, ensure your keywords are naturally integrated into measurable achievements." },
    { q: "Is my resume data kept private?", a: "Yes. All resumes are securely stored on AWS S3 and are only accessed by the AI engine during analysis. We never share or sell your personal data to third parties." },
    { q: "What's the difference between Free and Pro?", a: "The Free plan allows up to 3 resume analyses per month with standard ATS feedback. Pro offering includes 30 analyses, prioritized AI processing, and deep keyword gap analysis." },
    { q: "Why did a perfectly formatted resume get a low score?", a: "ATS systems and our AI prefer simple, single-column layouts. Double-column designs, heavy graphics, or complex tables often confuse parsers, leading to a lower 'Formatting Clarity' score even if it looks good to a human." },
];

export default function CandidateHelp() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                <div style={{ display: 'none' }} className="desktop-sidebar"><Sidebar /></div>
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 800, margin: '0 auto', width: '100%' }}>

                    <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                            <FiHelpCircle size={28} style={{ color: 'var(--color-primary)' }} />
                        </div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem' }}>How can we help?</h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>Browse FAQs or contact our support team directly</p>
                    </div>

                    <div style={{ position: 'relative', marginBottom: '3rem' }}>
                        <FiSearch size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search for answers (e.g., 'billing', 'ats score')..."
                            className="input-field"
                            style={{ paddingLeft: '2.75rem', fontSize: '1rem', padding: '1rem 1rem 1rem 2.75rem', borderRadius: '999px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                        />
                    </div>

                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '1.5rem' }}>Frequently Asked Questions</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
                        {FAQS.map((faq, i) => {
                            const isOpen = openIndex === i;
                            return (
                                <div key={i} className="card" style={{ padding: '0', overflow: 'hidden', cursor: 'pointer' }} onClick={() => setOpenIndex(isOpen ? -1 : i)}>
                                    <div style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: isOpen ? 'var(--color-subtle)' : 'transparent' }}>
                                        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: isOpen ? 'var(--color-primary)' : 'var(--color-fg)', margin: 0 }}>{faq.q}</h3>
                                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}><FiChevronDown style={{ color: 'var(--color-muted)' }} /></motion.div>
                                    </div>
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                                                <p style={{ padding: '0 1.5rem 1.5rem', margin: 0, fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>{faq.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>

                    <div className="card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--color-subtle)', border: '1px dashed var(--color-border)' }}>
                        <FiMessageCircle size={32} style={{ color: 'var(--color-primary)', marginBottom: '1rem' }} />
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Still need help?</h2>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem' }}>Our support team is available Monday to Friday during regular business hours.</p>
                        <button className="btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>Contact Support</button>
                    </div>

                </main>
            </div>
            <style>{`@media (min-width: 768px) { .desktop-sidebar { display: flex !important; } } .desktop-sidebar > * { display: flex; }`}</style>
        </div>
    );
}
