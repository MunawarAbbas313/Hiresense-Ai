import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar, FiCheckCircle, FiCpu, FiTarget } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const DIMENSIONS = [
    { label: 'Keyword Match', desc: 'Are the right skills and terms present for this role?', score: 92, color: '#16A34A' },
    { label: 'ATS Compatibility', desc: 'Will automated parsers correctly read every section?', score: 88, color: '#16A34A' },
    { label: 'Impact Metrics', desc: 'Do bullet points use quantified numbers and results?', score: 74, color: '#D97706' },
    { label: 'Formatting Clarity', desc: 'Is the layout clean, consistent, and easy to scan?', score: 85, color: '#16A34A' },
    { label: 'Skill Alignment', desc: 'Do your skills match what this employer requires?', score: 80, color: '#16A34A' },
    { label: 'Experience Relevance', desc: 'Is your work history targeted to the specific job?', score: 76, color: '#D97706' },
];

export default function AIScoring() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 700, height: 350, background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        <FiCpu size={13} /> AI Scoring Engine
                    </motion.span>
                    <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                        A score that actually<br /><span style={{ color: 'var(--color-primary)' }}>means something.</span>
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 540, margin: '0 auto 2rem' }}>
                        Our AI scores your resume across 6 critical dimensions using the same logic real ATS systems and human recruiters use — not generic advice.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Score my resume <FiArrowRight size={16} /></Link>
                    </motion.div>
                </div>
            </section>

            {/* Score breakdown visual */}
            <section style={{ padding: '1rem 0 4rem' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>

                        {/* Big score */}
                        <motion.div {...fadeUp(0)} className="card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                            <div style={{ position: 'relative', width: 140, height: 140, marginBottom: '1.5rem' }}>
                                <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                                    <circle cx="70" cy="70" r="60" fill="none" stroke="var(--color-subtle)" strokeWidth="12" />
                                    <circle cx="70" cy="70" r="60" fill="none" stroke="#16A34A" strokeWidth="12" strokeDasharray={`${2 * Math.PI * 60 * 0.84} ${2 * Math.PI * 60}`} strokeLinecap="round" />
                                </svg>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                    <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>84</span>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>/ 100</span>
                                </div>
                            </div>
                            <span className="badge badge-success" style={{ marginBottom: '0.75rem' }}>🎯 Excellent Resume</span>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>You're in the top 15% of candidates for this role. Two quick fixes could push you to 93+.</p>
                        </motion.div>

                        {/* Dimensions */}
                        <motion.div {...fadeUp(0.1)} className="card" style={{ padding: '2rem' }}>
                            <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.25rem' }}>Scoring Dimensions</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {DIMENSIONS.map((d) => (
                                    <div key={d.label}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                                            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)' }}>{d.label}</span>
                                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: d.color }}>{d.score}</span>
                                        </div>
                                        <div style={{ height: 6, background: 'var(--color-subtle)', borderRadius: 99, overflow: 'hidden' }}>
                                            <motion.div initial={{ width: 0 }} whileInView={{ width: `${d.score}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} style={{ height: '100%', borderRadius: 99, background: d.color }} />
                                        </div>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--color-muted)', marginTop: '0.25rem' }}>{d.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How the model works */}
            <section style={{ padding: '4rem 0 5rem', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>Built on real hiring data</motion.h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                        {[
                            { icon: FiCheckCircle, title: '5M+ Resumes Trained', desc: 'Our model trained on millions of real resumes and hiring outcomes.' },
                            { icon: FiTarget, title: 'Job-Specific', desc: 'Scoring adapts to the exact job description you provide.' },
                            { icon: FiStar, title: 'Continuously Updated', desc: 'Updated monthly with new hiring trends and ATS algorithm changes.' },
                            { icon: FiCpu, title: 'Explainable AI', desc: 'Every score point comes with a plain-English explanation.' },
                        ].map((item, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} className="card card-hover" style={{ padding: '2rem' }}>
                                <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: 'var(--color-primary)' }}><item.icon size={20} /></div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: '4rem 0', background: 'var(--color-primary)', textAlign: 'center' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>See your real score now</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>Free for your first 5 resumes.</motion.p>
                    <motion.div {...fadeUp(0.15)}><Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none' }}>Get my score <FiArrowRight size={16} /></Link></motion.div>
                </div>
            </section>
        </main>
    );
}
