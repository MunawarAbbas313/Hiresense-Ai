import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTarget, FiTrendingUp, FiCheckCircle, FiZap, FiArrowRight } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const STEPS = [
    { n: '01', title: 'Upload & analyze', desc: 'Upload your resume and we instantly identify keyword gaps, ATS issues, and formatting problems.' },
    { n: '02', title: 'Paste any job listing', desc: 'Target your resume to any specific job description for a laser-focused score and action plan.' },
    { n: '03', title: 'Apply with confidence', desc: 'Use our AI rewrite suggestions to strengthen each bullet point before you hit submit.' },
];

const FEATURES = [
    { icon: FiTarget, title: 'Job-Specific Scoring', desc: 'Your resume scored against the exact job you want, not a generic template.' },
    { icon: FiCheckCircle, title: 'ATS-Proof Your Resume', desc: 'Simulate how 50+ ATS systems will parse and score your resume before you apply.' },
    { icon: FiZap, title: 'AI Writing Coach', desc: 'Transform weak bullet points into powerful impact statements with one click.' },
    { icon: FiTrendingUp, title: 'Progress Tracking', desc: 'See your score improve over time as you refine your resume for each role.' },
];

export default function ForCandidates() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, right: -80, width: 600, height: 600, background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                        <div>
                            <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                                <FiTarget size={13} /> For Job Seekers
                            </motion.span>
                            <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                                Stop getting ghosted.<br /><span style={{ color: 'var(--color-primary)' }}>Start getting interviews.</span>
                            </motion.h1>
                            <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', marginBottom: '2rem' }}>
                                HireSense AI analyzes your resume against the job you want, tells you exactly what's missing, and helps you fix it in minutes — not hours.
                            </motion.p>
                            <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Get started free <FiArrowRight size={16} /></Link>
                            </motion.div>
                            <motion.div {...fadeUp(0.2)} style={{ display: 'flex', gap: '1.5rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
                                {[['150k+', 'Active Users'], ['95%', 'ATS Pass Rate'], ['3x', 'More Interviews']].map(([val, label]) => (
                                    <div key={label}>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--color-primary)', lineHeight: 1 }}>{val}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', fontWeight: 500 }}>{label}</p>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Visual */}
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                            <div className="card" style={{ padding: '2rem' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.5rem' }}>Resume Health Check</p>
                                {[
                                    { label: 'Keyword Match', pct: 91, color: '#16A34A' },
                                    { label: 'ATS Compatibility', pct: 85, color: '#16A34A' },
                                    { label: 'Impact Metrics', pct: 68, color: '#D97706' },
                                ].map((b) => (
                                    <div key={b.label} style={{ marginBottom: '1.125rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.375rem' }}>
                                            <span style={{ color: 'var(--color-fg)', fontWeight: 500 }}>{b.label}</span>
                                            <span style={{ color: b.color, fontWeight: 700 }}>{b.pct}%</span>
                                        </div>
                                        <div style={{ height: 8, background: 'var(--color-subtle)', borderRadius: 99, overflow: 'hidden' }}>
                                            <motion.div whileInView={{ width: `${b.pct}%` }} initial={{ width: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 }} style={{ height: '100%', borderRadius: 99, background: b.color }} />
                                        </div>
                                    </div>
                                ))}
                                <div style={{ marginTop: '1rem', padding: '0.875rem', background: 'rgba(22,163,74,0.07)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: '0.625rem' }}>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#16A34A', margin: 0 }}>✅ Strong candidate — ready to apply!</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Steps */}
            <section style={{ padding: '4rem 0', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '3rem', letterSpacing: '-0.02em' }}>3 steps to your next interview</motion.h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
                        {STEPS.map((s, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} style={{ textAlign: 'center' }}>
                                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--color-primary)', color: 'white', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', fontSize: '0.9rem' }}>{s.n}</div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>{s.title}</h3>
                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '4.5rem 0 5rem' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>Built for serious job seekers</motion.h2>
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
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>Your next job is one analysis away</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>Free forever for the first 5 analyses. No card needed.</motion.p>
                    <motion.div {...fadeUp(0.15)}><Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none' }}>Analyze my resume <FiArrowRight size={16} /></Link></motion.div>
                </div>
            </section>
        </main>
    );
}
