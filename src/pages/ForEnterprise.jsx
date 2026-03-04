import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShield, FiUsers, FiBarChart2, FiSettings, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const FEATURES = [
    { icon: FiUsers, title: 'Unlimited Seat Licenses', desc: 'Add your entire HR and TA team without per-seat pricing headaches.' },
    { icon: FiShield, title: 'SOC 2 Type II Compliant', desc: 'Enterprise-grade security with audit logs, SSO, and custom retention policies.' },
    { icon: FiBarChart2, title: 'Advanced Analytics Suite', desc: 'Cross-team dashboards, candidate cohort analysis, and custom reporting exports.' },
    { icon: FiSettings, title: 'ATS & HRIS Integrations', desc: 'Native integrations with Workday, Greenhouse, Lever, SAP SuccessFactors, and more.' },
];

const LOGOS = ['Accenture', 'Microsoft', 'Deloitte', 'IBM', 'Salesforce', 'McKinsey'];

export default function ForEnterprise() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 700, height: 350, background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        <FiShield size={13} /> Enterprise-Grade
                    </motion.span>
                    <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                        AI hiring infrastructure<br /><span style={{ color: 'var(--color-primary)' }}>built for scale.</span>
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 540, margin: '0 auto 2rem' }}>
                        From startup to Fortune 500 — HireSense AI provides the compliance, security, and integrations enterprise HR teams demand.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>Book a demo <FiArrowRight size={16} /></Link>
                        <a href="#features" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>See features</a>
                    </motion.div>
                </div>
            </section>

            {/* Social proof logos */}
            <section style={{ padding: '2rem 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', background: 'var(--color-subtle)' }}>
                <div className="container-app">
                    <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Trusted by enterprise teams at</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem 3rem', justifyContent: 'center', alignItems: 'center' }}>
                        {LOGOS.map((l) => (
                            <span key={l} style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-muted)', opacity: 0.55, letterSpacing: '-0.02em' }}>{l}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" style={{ padding: '4.5rem 0 5rem' }}>
                <div className="container-app">
                    <div style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto 3rem' }}>
                        <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', letterSpacing: '-0.02em' }}>Built for complex enterprise needs</motion.h2>
                    </div>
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
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>Talk to our enterprise team</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>Custom contracts, volume discounts, and dedicated onboarding support.</motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none' }}>Book a demo <FiArrowRight size={16} /></Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
