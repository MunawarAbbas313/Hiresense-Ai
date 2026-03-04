import { motion } from 'framer-motion';
import { FiTrendingUp, FiBarChart2, FiPieChart } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

const barData = [
    { month: 'Oct', score: 62 }, { month: 'Nov', score: 71 },
    { month: 'Dec', score: 78 }, { month: 'Jan', score: 84 }, { month: 'Feb', score: 92 },
];

const lineData = [
    { name: 'Week 1', apps: 3, interviews: 0 }, { name: 'Week 2', apps: 5, interviews: 1 },
    { name: 'Week 3', apps: 7, interviews: 2 }, { name: 'Week 4', apps: 6, interviews: 3 },
];

export default function CandidateAnalytics() {
    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                <div style={{ display: 'none' }} className="desktop-sidebar"><Sidebar /></div>
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 1200, margin: '0 auto', width: '100%', overflow: 'hidden' }}>

                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem' }}>My Analytics</h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>Track your resume performance and application success rate</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                <FiTrendingUp style={{ color: 'var(--color-primary)' }} />
                                <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>ATS Score Progression</h2>
                            </div>
                            <ResponsiveContainer width="100%" height={240}>
                                <BarChart data={barData}>
                                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem' }} />
                                    <Bar dataKey="score" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                <FiBarChart2 style={{ color: '#16A34A' }} />
                                <h2 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>Applications vs Interviews</h2>
                            </div>
                            <ResponsiveContainer width="100%" height={240}>
                                <LineChart data={lineData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem' }} />
                                    <Line type="monotone" name="Applications" dataKey="apps" stroke="var(--color-primary)" strokeWidth={3} dot={false} />
                                    <Line type="monotone" name="Interviews" dataKey="interviews" stroke="#16A34A" strokeWidth={3} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Keyword Impact Analysis</h2>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                            Resumes that included the missing keywords detected in your last scan (e.g., "AWS", "CI/CD") saw a <strong>34% higher callback rate</strong> in your target role. We recommend running another optimization scan after adding these to your experience section.
                        </p>
                    </div>

                </main>
            </div>
            <style>{`@media (min-width: 768px) { .desktop-sidebar { display: flex !important; } } .desktop-sidebar > * { display: flex; }`}</style>
        </div>
    );
}
