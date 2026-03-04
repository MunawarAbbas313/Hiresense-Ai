import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTarget, FiGlobe, FiHeart, FiShield, FiUsers, FiTrendingUp, FiArrowRight, FiZap } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
});

const STATS = [
    { value: '2M+', label: 'Resumes Analyzed' },
    { value: '50k+', label: 'Successful Hires' },
    { value: '150k+', label: 'Active Users' },
    { value: '85+', label: 'Countries' },
];

const VALUES = [
    { icon: FiShield, title: 'Privacy First', desc: 'Your data is encrypted, never sold, and you can delete it at any time.' },
    { icon: FiZap, title: 'AI-Powered', desc: 'Our models are trained on real-world hiring data for maximum accuracy.' },
    { icon: FiHeart, title: 'Human-Centered', desc: 'Technology that empowers people, not replaces them.' },
    { icon: FiGlobe, title: 'Globally Inclusive', desc: 'Supporting job seekers in 85+ countries with localized insights.' },
];

export default function About() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>

            {/* ===== HERO ===== */}
            <section style={{ paddingTop: '5rem', paddingBottom: '5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
                    width: 800, height: 400,
                    background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.div {...fadeUp(0)} style={{ marginBottom: '1.5rem' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.35rem 1rem',
                            background: 'rgba(37,99,235,0.1)',
                            border: '1px solid rgba(37,99,235,0.2)',
                            borderRadius: '9999px',
                            fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)',
                        }}>
                            Our story
                        </span>
                    </motion.div>
                    <motion.h1 {...fadeUp(0.05)} style={{
                        fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                        fontWeight: 900,
                        color: 'var(--color-fg)',
                        lineHeight: 1.1,
                        letterSpacing: '-0.03em',
                        marginBottom: '1.25rem',
                    }}>
                        We're transforming hiring<br />
                        <span style={{ color: 'var(--color-primary)' }}>with intelligence.</span>
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{
                        fontSize: '1.0625rem', lineHeight: 1.75,
                        color: 'var(--color-muted)',
                        maxWidth: 560, margin: '0 auto',
                    }}>
                        HireSense AI was born from a simple frustration: talented people were losing jobs to broken ATS systems, not lack of skill. We built the solution we wished existed.
                    </motion.p>
                </div>
            </section>

            {/* ===== MISSION + VISION ===== */}
            <section style={{ padding: '4rem 0', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                    }}>
                        <motion.div {...fadeUp(0)} className="card" style={{ padding: '2.5rem' }}>
                            <div style={{
                                width: 52, height: 52, borderRadius: '0.75rem',
                                background: 'rgba(37,99,235,0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1.25rem', color: 'var(--color-primary)',
                            }}>
                                <FiTarget size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.875rem' }}>Our Mission</h2>
                            <p style={{ fontSize: '0.9875rem', lineHeight: 1.75, color: 'var(--color-muted)' }}>
                                To democratize access to career opportunities by giving every candidate an expert AI resume reviewer — ensuring merit and potential outshine formatting glitches and keyword gaps.
                            </p>
                        </motion.div>

                        <motion.div {...fadeUp(0.1)} className="card" style={{ padding: '2.5rem' }}>
                            <div style={{
                                width: 52, height: 52, borderRadius: '0.75rem',
                                background: 'rgba(22,163,74,0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1.25rem', color: '#16A34A',
                            }}>
                                <FiGlobe size={24} />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.875rem' }}>Our Vision</h2>
                            <p style={{ fontSize: '0.9875rem', lineHeight: 1.75, color: 'var(--color-muted)' }}>
                                A world where hiring is transparent, fast, and unbiased — where the best candidates are always discovered, regardless of background, formatting style, or industry jargon.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== STATS ===== */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container-app">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                        gap: '2rem',
                        textAlign: 'center',
                    }}>
                        {STATS.map((s, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)}>
                                <p style={{
                                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                                    fontWeight: 900,
                                    color: 'var(--color-primary)',
                                    letterSpacing: '-0.03em',
                                    marginBottom: '0.25rem',
                                }}>
                                    {s.value}
                                </p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', fontWeight: 500 }}>{s.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CORE VALUES ===== */}
            <section style={{ padding: '4rem 0 5rem', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <div style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto 3rem' }}>
                        <motion.p {...fadeUp(0)} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                            What we stand for
                        </motion.p>
                        <motion.h2 {...fadeUp(0.05)} style={{ fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: 'var(--color-fg)', letterSpacing: '-0.02em' }}>
                            Our core values
                        </motion.h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                        {VALUES.map((v, i) => (
                            <motion.div
                                key={i}
                                {...fadeUp(i * 0.1)}
                                className="card card-hover"
                                style={{ padding: '2rem' }}
                            >
                                <div style={{
                                    width: 48, height: 48, borderRadius: '0.75rem',
                                    background: 'rgba(37,99,235,0.08)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '1.125rem', color: 'var(--color-primary)',
                                }}>
                                    <v.icon size={22} />
                                </div>
                                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>{v.title}</h3>
                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section style={{ padding: '5rem 0', background: 'var(--color-primary)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
                }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 900, color: 'white', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        Ready to accelerate your hiring journey?
                    </motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2rem' }}>
                        Join thousands who found success with HireSense AI.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/signup" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'white', color: 'var(--color-primary)',
                            fontWeight: 700, fontSize: '1rem',
                            borderRadius: '0.5rem', textDecoration: 'none',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                            transition: 'transform 0.15s ease',
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Get started free <FiArrowRight size={16} />
                        </Link>
                        <Link to="/contact" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'rgba(255,255,255,0.12)',
                            color: 'white',
                            fontWeight: 600, fontSize: '1rem',
                            borderRadius: '0.5rem', textDecoration: 'none',
                            border: '1px solid rgba(255,255,255,0.25)',
                            transition: 'background 0.2s ease',
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                        >
                            Contact sales
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
