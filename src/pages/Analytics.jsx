import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrendingUp, FiBarChart2, FiPieChart, FiArrowRight, FiZap } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const barData = [
    { month: 'Aug', score: 58 }, { month: 'Sep', score: 63 }, { month: 'Oct', score: 71 },
    { month: 'Nov', score: 78 }, { month: 'Dec', score: 84 }, { month: 'Jan', score: 92 },
];

const lineData = [
    { name: 'Week 1', applications: 3, responses: 0 }, { name: 'Week 2', applications: 5, responses: 1 },
    { name: 'Week 3', applications: 7, responses: 2 }, { name: 'Week 4', applications: 6, responses: 3 },
    { name: 'Week 5', applications: 8, responses: 5 }, { name: 'Week 6', applications: 10, responses: 7 },
];

const FEATURES = [
    { icon: FiTrendingUp, title: 'Score Over Time', desc: 'Track exactly how your resume improves with each edit and submission.' },
    { icon: FiBarChart2, title: 'Application Funnel', desc: 'Monitor how many applications lead to responses, interviews, and offers.' },
    { icon: FiPieChart, title: 'Skill Gap Analysis', desc: 'Visual breakdown of matched vs missing skills across every application.' },
    { icon: FiZap, title: 'AI Benchmarking', desc: 'Compare your profile against successful candidates in your target role.' },
];

export default function Analytics() {
    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero */}
            <section style={{ padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)', width: 700, height: 350, background: 'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div className="container-app" style={{ position: 'relative' }}>
                    <motion.span {...fadeUp(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 1rem', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        <FiBarChart2 size={13} /> Career Intelligence
                    </motion.span>
                    <motion.h1 {...fadeUp(0.05)} style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', marginTop: '0.5rem' }}>
                        Data-driven insights for<br /><span style={{ color: 'var(--color-primary)' }}>your career strategy.</span>
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'var(--color-muted)', maxWidth: 520, margin: '0 auto 2rem' }}>
                        Stop guessing. Our analytics dashboard shows exactly why you're getting responses on some applications and crickets on others.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/signup" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>View my analytics <FiArrowRight size={16} /></Link>
                    </motion.div>
                </div>
            </section>

            {/* Live charts */}
            <section style={{ padding: '1rem 0 4rem' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        <motion.div {...fadeUp(0)} className="card" style={{ padding: '1.5rem' }}>
                            <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1rem' }}>Resume Score Progression</p>
                            <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={barData}><XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem', fontSize: '0.8rem' }} /><Bar dataKey="score" fill="var(--color-primary)" radius={[4, 4, 0, 0]} /></BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                        <motion.div {...fadeUp(0.1)} className="card" style={{ padding: '1.5rem' }}>
                            <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1rem' }}>Application vs Response Rate</p>
                            <ResponsiveContainer width="100%" height={200}>
                                <LineChart data={lineData}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem', fontSize: '0.8rem' }} /><Line type="monotone" dataKey="applications" stroke="var(--color-primary)" strokeWidth={2} dot={false} /><Line type="monotone" dataKey="responses" stroke="#16A34A" strokeWidth={2} dot={false} /></LineChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '4rem 0 5rem', background: 'var(--color-subtle)', borderTop: '1px solid var(--color-border)' }}>
                <div className="container-app">
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--color-fg)', textAlign: 'center', marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>Everything you need to make data-backed decisions</motion.h2>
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
                    <motion.h2 {...fadeUp(0)} style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>Unlock your career analytics today</motion.h2>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '1.75rem' }}>Free plan includes 5 analyses. No card needed.</motion.p>
                    <motion.div {...fadeUp(0.15)}><Link to="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 2rem', background: 'white', color: 'var(--color-primary)', fontWeight: 700, borderRadius: '0.5rem', textDecoration: 'none' }}>Get started free <FiArrowRight size={16} /></Link></motion.div>
                </div>
            </section>
        </main>
    );
}
