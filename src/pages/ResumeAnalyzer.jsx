import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiUpload, FiTarget, FiCheckCircle, FiZap, FiArrowRight } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const STEPS = [
    { n: '01', title: 'Upload your resume', desc: 'Drag & drop or browse your PDF or DOCX file. We preserve every detail.' },
    { n: '02', title: 'Paste the job listing', desc: 'Drop in the full job description text or URL for pinpoint analysis.' },
    { n: '03', title: 'Get your AI report', desc: 'Score, keyword gaps, formatting tips, and rewrite suggestions — all in 20 seconds.' },
];

const FEATURES = [
    { icon: FiTarget, title: 'ATS Simulation', desc: 'Replicate how Greenhouse, Workday & Lever parse your resume before you apply.' },
    { icon: FiCheckCircle, title: 'Keyword Gap Report', desc: 'See exactly which critical terms are missing and where to add them.' },
    { icon: FiZap, title: 'AI Rewrite Assistant', desc: 'Click any bullet point and get 3 AI-generated stronger alternatives.' },
    { icon: FiUpload, title: 'Unlimited Formats', desc: 'PDF, DOCX, and plain text — all formats parsed with 99% accuracy.' },
];

export default function ResumeAnalyzer() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 700, height: 350, background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        <FiZap size={13} /> AI-Powered Analysis
                    </motion.span>
                    <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                        The smartest resume analyzer<br />in the industry.
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 520, margin: '0 auto 2rem' }}>
                        Upload your resume once and instantly know exactly why you're not getting callbacks — and get AI-powered fixes.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Analyze my resume <FiArrowRight size={16} /></Link>
                        <Link to="/about" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>See how it works</Link>
                    </motion.div>
                </div>
            </section>

            {/* Upload mockup */}
            <section style={{ padding: '0 0 4rem' }}>
                <div className="container-app">
                    <motion.div {...fadeUp(0)} className="card" style={{ padding: '3rem', textAlign: 'center', borderStyle: 'dashed', borderWidth: 2, borderColor: 'var(--color-primary)', background: 'rgba(37,99,235,0.03)', cursor: 'pointer', transition: 'background 0.2s ease' }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.06)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.03)'}
                    >
                        <div style={{ width: 64, height: 64, borderRadius: '1rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--color-primary)' }}>
                            <FiUpload size={28} />
                        </div>
                        <p style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Drop your resume here</p>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', marginBottom: '1.25rem' }}>PDF or DOCX · Max 10MB</p>
                        <Link to="/signup" className="btn-primary">Get started free</Link>
                    </motion.div>
                </div>
            </section>

            {/* Steps */}
            <section style={{ padding: '4rem 0', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.02em' }}>How it works</motion.h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
                        {STEPS.map((s, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} style={{ textAlign: 'center' }}>
                                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--color-primary)', color: 'white', fontWeight: 900, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>{s.n}</div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>{s.title}</h3>
                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '4rem 0 5rem' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>Everything in one analysis</motion.h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                        {FEATURES.map((f, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} className="card card-hover" style={{ padding: '2rem' }}>
                                <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: 'var(--color-primary)' }}><f.icon size={20} /></div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>{f.title}</h3>
                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: '4rem 0', background: 'var(--color-primary)', textAlign: 'center' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Start your free analysis now</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>No credit card required. Results in under 30 seconds.</motion.p>
                    <motion.div {...fadeUp(0.15)}><Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>Analyze free <FiArrowRight size={16} /></Link></motion.div>
                </div>
            </section>
        </main>
    );
}
