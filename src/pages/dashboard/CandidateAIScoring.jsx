import { motion } from 'framer-motion';
import { FiZap, FiCheckCircle, FiCpu, FiTarget } from 'react-icons/fi';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

export default function CandidateAIScoring() {
    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                <div style={{ display: 'none' }} className="desktop-sidebar"><Sidebar /></div>
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 1000, margin: '0 auto', width: '100%' }}>

                    <div style={{ marginBottom: '2.5rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem' }}>AI Scoring Engine</h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>Understanding how Gemini AI evaluates your resume</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: '2rem' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '0.75rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                <FiCpu size={24} style={{ color: 'var(--color-primary)' }} />
                            </div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, marginBottom: '0.5rem' }}>Semantic Analysis</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                                Unlike traditional ATS systems that rely on exact keyword matching, our Gemini-powered engine understands context. It knows that "Node.js" and "Express" are related to "Backend Development".
                            </p>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card" style={{ padding: '2rem' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '0.75rem', background: 'rgba(217,119,6,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                <FiTarget size={24} style={{ color: '#D97706' }} />
                            </div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, marginBottom: '0.5rem' }}>Role Targeting</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                                When you upload a job description, the AI builds a custom profile of the "ideal candidate" and measures your resume against it, pinpointing exactly where you fall short of recruiter expectations.
                            </p>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card" style={{ padding: '2rem' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '0.75rem', background: 'rgba(22,163,74,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                <FiCheckCircle size={24} style={{ color: '#16A34A' }} />
                            </div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, marginBottom: '0.5rem' }}>Impact Measurement</h2>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6, margin: 0 }}>
                                The engine specifically looks for quantified achievements (e.g., "Increased sales by 20%"). Statements with data points receive a much higher weighting than generic responsibilities.
                            </p>
                        </motion.div>

                    </div>

                    <div className="card" style={{ marginTop: '2rem', padding: '2rem', background: 'var(--color-subtle)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <FiZap size={20} style={{ color: 'var(--color-primary)' }} />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>The Scoring Formula</h3>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                            <li><strong>40% Keyword Match:</strong> Presence of critical hard and soft skills requested by the job description.</li>
                            <li><strong>30% Experience Relevance:</strong> Similarity of past roles and measurable impact to the target role.</li>
                            <li><strong>20% Formatting Clarity:</strong> Ability for legacy ATS software to easily extract text without layout errors.</li>
                            <li><strong>10% Detail & Tone:</strong> Use of strong action verbs and professional, confident phrasing.</li>
                        </ul>
                    </div>

                </main>
            </div>
            <style>{`@media (min-width: 768px) { .desktop-sidebar { display: flex !important; } } .desktop-sidebar > * { display: flex; }`}</style>
        </div>
    );
}
