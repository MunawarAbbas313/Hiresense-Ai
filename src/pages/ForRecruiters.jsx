import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiUsers, FiBarChart2, FiFilter, FiTarget, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const FEATURES = [
    { icon: FiUsers, title: 'AI Candidate Scoring', desc: 'Every applicant gets an AI score against your job description — no manual screening needed.' },
    { icon: FiBarChart2, title: 'Pipeline Analytics', desc: 'Visual funnel shows exactly where candidates drop off from applied to hired.' },
    { icon: FiFilter, title: 'Smart Filtering', desc: 'Filter candidates by score, skill match, experience relevance, and ATS compatibility in seconds.' },
    { icon: FiTarget, title: 'Job-Fit Benchmarking', desc: 'Compare all applicants side-by-side against your ideal candidate profile efficiently.' },
];

const RESULTS = [
    { metric: '40%', label: 'Faster time-to-hire' },
    { metric: '60%', label: 'Reduction in screening time' },
    { metric: '3x', label: 'More qualified interviews' },
];

export default function ForRecruiters() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: -80, width: 600, height: 600, background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                        <div>
                            <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                                <FiUsers size={13} /> For Hiring Teams
                            </motion.span>
                            <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                                Hire the right people<br /><span style={{ color: 'var(--color-primary)' }}>40% faster with AI.</span>
                            </motion.h1>
                            <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', marginBottom: '2rem' }}>
                                Stop drowning in unqualified resumes. HireSense AI scores every applicant against your job requirements so you can focus on the best candidates immediately.
                            </motion.p>
                            <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Start hiring smarter <FiArrowRight size={16} /></Link>
                                <Link to="/contact" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Talk to sales</Link>
                            </motion.div>
                        </div>

                        {/* Visual: candidate card list */}
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                            <div className="card" style={{ overflow: 'hidden' }}>
                                <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>Top Candidates — Sr. Frontend Dev</p>
                                    <span className="badge badge-success">12 matched</span>
                                </div>
                                {[
                                    { name: 'Ayesha Rahman', score: 94, stage: 'Interview', match: '#16A34A' },
                                    { name: 'Carlos Mendez', score: 88, stage: 'Shortlisted', match: '#16A34A' },
                                    { name: 'Jordan Patel', score: 76, stage: 'Applied', match: '#D97706' },
                                ].map((c, i) => (
                                    <div key={i} style={{ padding: '0.875rem 1.25rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '1rem', transition: 'background 0.15s ease' }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-subtle)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
                                            {c.name.charAt(0)}
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-fg)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <span style={{ fontSize: '0.875rem', fontWeight: 800, color: c.match }}>{c.score}</span>
                                            <span style={{ padding: '0.2rem 0.625rem', background: `${c.match}15`, color: c.match, borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 700 }}>{c.stage}</span>
                                        </div>
                                    </div>
                                ))}
                                <div style={{ padding: '1rem 1.25rem', textAlign: 'center' }}>
                                    <Link to="/signup" style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View all candidates →</Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Results stats */}
            <section style={{ padding: '3.5rem 0', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                        {RESULTS.map((r, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)}>
                                <p style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 900, color: 'var(--color-primary)', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>{r.metric}</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', fontWeight: 500 }}>{r.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '4.5rem 0 5rem' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>Everything your team needs to hire faster</motion.h2>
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
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>Start hiring smarter today</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>Free for teams up to 3 recruiters. No setup fee.</motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none' }}>Get started free <FiArrowRight size={16} /></Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
