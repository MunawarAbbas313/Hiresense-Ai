import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiTrendingUp, FiTarget, FiZap, FiArrowRight, FiShield, FiUsers } from 'react-icons/fi';

/* ── Animation helpers ── */
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
});

/* ── Section heading ── */
function SectionHeading({ eyebrow, title, desc }) {
    return (
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 3.5rem' }}>
            {eyebrow && (
                <motion.p {...fadeUp(0)} style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                    {eyebrow}
                </motion.p>
            )}
            <motion.h2 {...fadeUp(0.05)} style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: 'var(--color-fg)', lineHeight: 1.15, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                {title}
            </motion.h2>
            {desc && (
                <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>
                    {desc}
                </motion.p>
            )}
        </div>
    );
}

/* ── Feature Card ── */
function FeatureCard({ icon: Icon, title, desc, delay }) {
    return (
        <motion.div {...fadeUp(delay)} className="card card-hover" style={{ padding: '2rem' }}>
            <div style={{
                width: 48, height: 48,
                borderRadius: '0.75rem',
                background: 'rgba(37,99,235,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem',
                color: 'var(--color-primary)',
            }}>
                <Icon size={22} />
            </div>
            <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.625rem' }}>
                {title}
            </h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>
                {desc}
            </p>
        </motion.div>
    );
}

/* ── Stat card ── */
function Stat({ value, label }) {
    return (
        <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: 'var(--color-primary)', letterSpacing: '-0.03em', marginBottom: '0.25rem' }}>
                {value}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', fontWeight: 500 }}>{label}</p>
        </div>
    );
}

/* ── Main Page ── */
export default function LandingPage() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>

            {/* ===== HERO ===== */}
            <section style={{ paddingTop: '4rem', paddingBottom: '5rem', position: 'relative', overflow: 'hidden' }}>
                {/* BG glow */}
                <div style={{
                    position: 'absolute', top: -120, right: -100,
                    width: 700, height: 700,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div className="container-app">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '3rem',
                        alignItems: 'center',
                    }}>
                        {/* Left text */}
                        <div>
                            <motion.div {...fadeUp(0)} style={{ marginBottom: '1.5rem' }}>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.35rem 0.875rem',
                                    background: 'rgba(37,99,235,0.1)',
                                    border: '1px solid rgba(37,99,235,0.2)',
                                    borderRadius: '9999px',
                                    fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)',
                                }}>
                                    <FiZap size={13} /> HireSense AI 2.0 — Now live
                                </span>
                            </motion.div>

                            <motion.h1 {...fadeUp(0.05)} style={{
                                fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                                fontWeight: 900,
                                color: 'var(--color-fg)',
                                lineHeight: 1.1,
                                letterSpacing: '-0.03em',
                                marginBottom: '1.25rem',
                            }}>
                                Land your dream job with{' '}
                                <span style={{ color: 'var(--color-primary)' }}>AI-optimized</span>{' '}
                                resumes.
                            </motion.h1>

                            <motion.p {...fadeUp(0.1)} style={{
                                fontSize: '1.0625rem',
                                lineHeight: 1.75,
                                color: 'var(--color-muted)',
                                marginBottom: '2rem',
                                maxWidth: 480,
                            }}>
                                Stop wondering why you're not getting callbacks. Our AI analyzes your resume against millions of data points to guarantee you pass ATS filters and impress human reviewers.
                            </motion.p>

                            <motion.div {...fadeUp(0.15)} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                                <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 1.75rem' }}>
                                    Start for free <FiArrowRight size={16} />
                                </Link>
                                <Link to="/about" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 1.75rem' }}>
                                    See how it works
                                </Link>
                            </motion.div>

                            <motion.p {...fadeUp(0.2)} style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                                No credit card required · 14-day Pro trial
                            </motion.p>
                        </div>

                        {/* Right: Dashboard Mockup */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <div className="card" style={{ overflow: 'hidden' }}>
                                {/* Browser bar */}
                                <div style={{
                                    height: 40,
                                    background: 'var(--color-subtle)',
                                    borderBottom: '1px solid var(--color-border)',
                                    display: 'flex', alignItems: 'center',
                                    padding: '0 1rem', gap: '0.5rem'
                                }}>
                                    {['#DC2626', '#D97706', '#16A34A'].map((c, i) => (
                                        <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                                    ))}
                                </div>

                                <div style={{ padding: '1.5rem' }}>
                                    {/* Score row */}
                                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                        <div style={{
                                            width: 100, height: 100,
                                            borderRadius: '50%',
                                            border: '8px solid var(--color-success, #16A34A)',
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0,
                                        }}>
                                            <span style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-fg)' }}>92</span>
                                            <span style={{ fontSize: '0.65rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Score</span>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1px' }}>Excellent Match</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginBottom: '0.75rem' }}>Top 5% of applicants</p>
                                            <span className="badge badge-success">ATS Passed</span>
                                        </div>
                                    </div>

                                    {/* Skill bars */}
                                    {[
                                        { label: 'Keyword Match', pct: 94, color: '#16A34A' },
                                        { label: 'Formatting & ATS', pct: 88, color: 'var(--color-primary)' },
                                        { label: 'Impact Metrics', pct: 90, color: '#16A34A' },
                                    ].map((bar) => (
                                        <div key={bar.label} style={{ marginBottom: '0.875rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.375rem' }}>
                                                <span style={{ color: 'var(--color-fg)', fontWeight: 500 }}>{bar.label}</span>
                                                <span style={{ color: 'var(--color-fg)', fontWeight: 700 }}>{bar.pct}%</span>
                                            </div>
                                            <div style={{ height: 6, background: 'var(--color-subtle)', borderRadius: 99, overflow: 'hidden' }}>
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${bar.pct}%` }}
                                                    transition={{ duration: 1.1, delay: 0.6 }}
                                                    style={{ height: '100%', borderRadius: 99, background: bar.color }}
                                                />
                                            </div>
                                        </div>
                                    ))}

                                    {/* Tip box */}
                                    <div style={{
                                        marginTop: '1rem',
                                        padding: '0.875rem',
                                        background: 'rgba(37,99,235,0.06)',
                                        border: '1px solid rgba(37,99,235,0.15)',
                                        borderRadius: '0.625rem',
                                        display: 'flex', gap: '0.75rem',
                                    }}>
                                        <FiZap size={16} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                                        <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--color-muted)', margin: 0 }}>
                                            <strong style={{ color: 'var(--color-fg)' }}>AI Tip:</strong> Quantify your impact in bullet point 3 under Senior Developer — metrics increase recruiter response by 40%.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating badge */}
                            <motion.div
                                animate={{ y: [-6, 6, -6] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                                className="card"
                                style={{
                                    position: 'absolute',
                                    marginTop: '-3rem',
                                    marginLeft: '-1.5rem',
                                    padding: '0.75rem 1rem',
                                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                                    zIndex: 5,
                                }}
                            >
                                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(22,163,74,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <FiTrendingUp size={18} style={{ color: '#16A34A' }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-fg)', margin: 0 }}>+300%</p>
                                    <p style={{ fontSize: '0.72rem', color: 'var(--color-muted)', margin: 0 }}>Interview Rate</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ===== STATS BAR ===== */}
            <section style={{
                background: 'var(--color-subtle)',
                borderTop: '1px solid var(--color-border)',
                borderBottom: '1px solid var(--color-border)',
                padding: '2.5rem 0',
            }}>
                <div className="container-app">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                        gap: '2rem',
                    }}>
                        <Stat value="2M+" label="Resumes Analyzed" />
                        <Stat value="150k+" label="Active Users" />
                        <Stat value="50k+" label="Successful Hires" />
                        <Stat value="95%" label="ATS Pass Rate" />
                    </div>
                </div>
            </section>

            {/* ===== FEATURES ===== */}
            <section className="section-py" id="features">
                <div className="container-app">
                    <SectionHeading
                        eyebrow="Built for results"
                        title="Everything you need to bypass the ATS"
                        desc="Stop sending your resume into black holes. Get the exact insights you need to tailor every application and stand out."
                    />
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: '1.5rem',
                    }}>
                        <FeatureCard delay={0} icon={FiTarget} title="Job-Specific Targeting" desc="Paste any job description and we instantly highlight the exact keywords your resume is missing." />
                        <FeatureCard delay={0.1} icon={FiCheckCircle} title="ATS Compatibility" desc="We verify your resume against real ATS parsing logic so recruiters actually see your experience." />
                        <FeatureCard delay={0.2} icon={FiZap} title="AI Rewrite Suggestions" desc="Get line-by-line AI suggestions that make your bullet points sound more impactful and results-focused." />
                        <FeatureCard delay={0.3} icon={FiShield} title="Data Privacy" desc="Your resume is encrypted at rest and in transit. We never share or sell your data." />
                        <FeatureCard delay={0.4} icon={FiTrendingUp} title="Progress Tracking" desc="Watch your resume score improve over time with our intuitive progress dashboard." />
                        <FeatureCard delay={0.5} icon={FiUsers} title="Recruiter Tools" desc="Powerful hiring pipeline management for recruiters with AI candidate scoring built in." />
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="section-py" style={{ background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <SectionHeading
                        eyebrow="Simple 3-step process"
                        title="Go from invisible to irresistible in minutes"
                    />
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '2rem',
                    }}>
                        {[
                            { step: '01', title: 'Upload your resume', desc: 'Upload your PDF or Word document. We support all major formats.' },
                            { step: '02', title: 'Paste the job listing', desc: 'Drop in the job description URL or text and we analyze the match.' },
                            { step: '03', title: 'Get your action plan', desc: 'Receive an AI-powered score, gap report, and rewrite suggestions instantly.' },
                        ].map((item, i) => (
                            <motion.div key={i} {...fadeUp(i * 0.1)} style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: 56, height: 56,
                                    borderRadius: '50%',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    fontWeight: 900, fontSize: '1rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 1.25rem',
                                }}>
                                    {item.step}
                                </div>
                                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.625rem' }}>{item.title}</h3>
                                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--color-muted)' }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PRICING CATALOGUE ===== */}
            <section className="section-py" id="pricing">
                <div className="container-app">
                    <SectionHeading
                        eyebrow="Simple, transparent pricing"
                        title="Choose the right plan for your career"
                        desc="Start for free, upgrade when you need more power. Cancel anytime."
                    />

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        alignItems: 'stretch',
                        maxWidth: 1200,
                        margin: '0 auto'
                    }}>
                        {/* Free Tier */}
                        <div className="card" style={{ padding: '2.5rem 2rem', border: '1px solid var(--color-border)', borderRadius: '1rem', background: 'var(--color-bg)' }}>
                            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Candidate</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Free</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem', minHeight: 40 }}>Test out the AI features and start improving your resume.</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>$0</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>/month</span>
                            </div>
                            <Link to="/signup" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', marginBottom: '2rem' }}>Get Started Free</Link>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>3 resume scans / month</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Basic ATS scoring</span>
                                </li>
                            </ul>
                        </div>

                        {/* Pro Candidate */}
                        <div className="card" style={{ padding: '2.5rem 2rem', border: '2px solid var(--color-primary)', borderRadius: '1.25rem', background: 'var(--color-bg)', position: 'relative', boxShadow: '0 20px 40px rgba(37,99,235,0.1)' }}>
                            <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'var(--color-primary)', color: 'white', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0.35rem 1rem', borderRadius: '999px' }}>
                                Most Popular
                            </div>
                            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Candidate</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Pro Candidate</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem', minHeight: 40 }}>Perfect for active job seekers needing continuous optimization.</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>$19</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>/month</span>
                            </div>
                            <Link to="/signup" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', marginBottom: '2rem' }}>Start Free Trial</Link>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-fg)', fontWeight: 500 }}>
                                    <FiCheckCircle size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                                    <span>Unlimited scans / month</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-fg)', fontWeight: 500 }}>
                                    <FiCheckCircle size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                                    <span>Advanced semantic AI feedback</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-fg)', fontWeight: 500 }}>
                                    <FiCheckCircle size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: 2 }} />
                                    <span>Application analytics tracking</span>
                                </li>
                            </ul>
                        </div>

                        {/* Recruiter Starter */}
                        <div className="card" style={{ padding: '2.5rem 2rem', border: '1px solid var(--color-border)', borderRadius: '1rem', background: 'var(--color-bg)' }}>
                            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(217,119,6,0.1)', color: '#D97706', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Recruiter</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Starter</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem', minHeight: 40 }}>Great for freelance recruiters and small agencies.</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>$49</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>/month</span>
                            </div>
                            <Link to="/signup" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', marginBottom: '2rem' }}>Get Started</Link>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>50 candidate analyses / month</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Candidate dashboard</span>
                                </li>
                            </ul>
                        </div>

                        {/* Recruiter Pro */}
                        <div className="card" style={{ padding: '2.5rem 2rem', border: '1px solid var(--color-border)', borderRadius: '1rem', background: 'var(--color-bg)' }}>
                            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(217,119,6,0.1)', color: '#D97706', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Recruiter</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Pro</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem', minHeight: 40 }}>Scale your hiring pipeline with unlimited analyses.</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>$149</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>/month</span>
                            </div>
                            <Link to="/signup" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', marginBottom: '2rem' }}>Get Started</Link>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Unlimited candidate analyses</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>ATS integrations</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Pipeline bulk-scoring</span>
                                </li>
                            </ul>
                        </div>

                        {/* Enterprise */}
                        <div className="card" style={{ padding: '2.5rem 2rem', border: '1px solid var(--color-border)', borderRadius: '1rem', background: 'var(--color-bg)' }}>
                            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(22,163,74,0.1)', color: '#16A34A', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Enterprise</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.5rem' }}>Enterprise</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '1.5rem', minHeight: 40 }}>Full API access and multi-seat team orchestration.</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '2rem' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>$499</span>
                                <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>/month</span>
                            </div>
                            <Link to="/contact" className="btn-secondary" style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', marginBottom: '2rem' }}>Contact Sales</Link>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Programmatic API access</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Team accounts + strict RBAC</span>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                                    <FiCheckCircle size={18} style={{ color: '#16A34A', flexShrink: 0, marginTop: 2 }} />
                                    <span>Dedicated Account Manager</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== CTA ===== */}
            <section className="section-py" style={{ background: 'var(--color-primary)', textAlign: 'center', overflow: 'hidden', position: 'relative' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 900, color: 'white', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        Ready to supercharge your career?
                    </motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2rem', maxWidth: 480, margin: '0 auto 2rem' }}>
                        Join 50,000+ professionals who transformed their job search with HireSense AI.
                    </motion.p>
                    <motion.div {...fadeUp(0.2)}>
                        <Link to="/signup" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'white',
                            color: 'var(--color-primary)',
                            fontWeight: 700, fontSize: '1rem',
                            borderRadius: '0.5rem',
                            textDecoration: 'none',
                            transition: 'transform 0.15s ease, box-shadow 0.2s ease',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                        >
                            Create your free account <FiArrowRight size={16} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
