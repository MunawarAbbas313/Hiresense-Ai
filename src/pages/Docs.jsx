import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCode, FiLock, FiZap, FiBook, FiArrowRight, FiExternalLink } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const ENDPOINTS = [
    { method: 'POST', path: '/api/v1/resume/analyze', desc: 'Upload and analyze a resume against a job description.' },
    { method: 'GET', path: '/api/v1/resume/:id', desc: 'Retrieve a previously analyzed resume by ID.' },
    { method: 'GET', path: '/api/v1/resume/user/all', desc: 'List all resumes for the authenticated user.' },
    { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate and receive a JWT token.' },
    { method: 'POST', path: '/api/v1/auth/signup', desc: 'Register a new user account.' },
];

const METHOD_COLORS = { GET: '#16A34A', POST: 'var(--color-primary)', DELETE: '#DC2626', PUT: '#D97706' };

const GUIDES = [
    { icon: FiZap, title: 'Quickstart Guide', desc: 'Integrate HireSense AI into your app in under 5 minutes.', badge: 'Start here' },
    { icon: FiLock, title: 'Authentication', desc: 'JWT-based auth flow — how to get and refresh API tokens.', badge: 'Security' },
    { icon: FiCode, title: 'Resume Analysis API', desc: 'Full reference for the core scoring and analysis endpoints.', badge: 'Core API' },
    { icon: FiBook, title: 'Webhooks & Events', desc: 'Receive real-time callbacks when analysis jobs complete.', badge: 'Advanced' },
];

export default function Docs() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0 3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 700, height: 350, background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        <FiCode size={13} /> REST API v1.0
                    </motion.span>
                    <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                        Developer Documentation
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 520, margin: '0 auto 2rem' }}>
                        Everything you need to integrate HireSense AI's resume scoring and analytics into your app or HR platform.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Get API key <FiArrowRight size={16} /></Link>
                        <a href="#endpoints" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Browse endpoints</a>
                    </motion.div>
                </div>
            </section>

            {/* Guide cards */}
            <section style={{ padding: '2rem 0 3rem' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
                        {GUIDES.map((g, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} className="card card-hover" style={{ padding: '1.75rem', cursor: 'pointer' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}><g.icon size={20} /></div>
                                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{g.badge}</span>
                                </div>
                                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>{g.title}</h3>
                                <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--color-muted)', marginBottom: '1rem' }}>{g.desc}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-primary)', fontSize: '0.8rem', fontWeight: 600 }}>
                                    Read guide <FiExternalLink size={12} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* API Endpoints */}
            <section id="endpoints" style={{ padding: '3rem 0 5rem' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>API Reference</motion.h2>
                    {/* Base URL */}
                    <motion.div {...fadeUp(0.05)} className="card" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Base URL</span>
                        <code style={{ fontSize: '0.875rem', color: 'var(--color-primary)', fontWeight: 600, background: 'rgba(37,99,235,0.07)', padding: '0.25rem 0.75rem', borderRadius: '0.375rem' }}>
                            https://api.hiresense.ai/v1
                        </code>
                    </motion.div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {ENDPOINTS.map((ep, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.07)} className="card" style={{ padding: '1.25rem 1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 52, padding: '0.2rem 0.625rem', background: `${METHOD_COLORS[ep.method]}18`, color: METHOD_COLORS[ep.method], borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.06em' }}>{ep.method}</span>
                                <code style={{ fontSize: '0.875rem', color: 'var(--color-fg)', fontWeight: 600, flex: 1, minWidth: 180 }}>{ep.path}</code>
                                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)', flex: 2, minWidth: 180 }}>{ep.desc}</span>
                                <a href="#" style={{ color: 'var(--color-primary)', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    Docs <FiExternalLink size={12} />
                                </a>
                            </motion.div>
                        ))}
                    </div>

                    {/* Code block */}
                    <motion.div {...fadeUp(0.2)} className="card" style={{ marginTop: '2rem', overflow: 'hidden' }}>
                        <div style={{ padding: '0.875rem 1.25rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#DC2626' }} />
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#D97706' }} />
                            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#16A34A' }} />
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginLeft: '0.5rem' }}>Example request</span>
                        </div>
                        <pre style={{
                            margin: 0, padding: '1.5rem',
                            background: '#0F172A',
                            color: '#e2e8f0',
                            fontSize: '0.8rem', lineHeight: 1.7,
                            overflowX: 'auto',
                            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                        }}>{`curl -X POST https://api.hiresense.ai/v1/resume/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "resume=@/path/to/resume.pdf" \\
  -F "jobDescription=Senior React Developer with 3+ years..."`}</pre>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
