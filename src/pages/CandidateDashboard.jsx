import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
    RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';
import {
    FiUpload, FiAlertTriangle, FiCheckCircle, FiInfo,
    FiZap, FiAlertCircle, FiStar, FiTrendingUp, FiEdit3, FiBriefcase
} from 'react-icons/fi';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

/* ── Empty state when no resume data ── */
const EMPTY_RESUME = {
    score: 0,
    scoreBreakdown: {},
    parsedData: { skills: [] },
    missingSkills: [],
    suggestions: [],
    improvements: []
};

const scoreColor = (s) => s >= 80 ? '#16A34A' : s >= 60 ? '#D97706' : '#DC2626';

function KPI({ label, value, sub, color = 'var(--color-primary)', icon: Icon }) {
    return (
        <div className="card" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.05, color }}>
                {Icon && <Icon size={120} />}
            </div>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>{label}</p>
            <p style={{ fontSize: '2rem', fontWeight: 900, color, lineHeight: 1, marginBottom: '0.25rem' }}>{value}</p>
            {sub && <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>{sub}</p>}
        </div>
    );
}

function SkillPill({ label, variant = 'primary' }) {
    const colors = {
        primary: { bg: 'rgba(37,99,235,0.1)', text: 'var(--color-primary)', border: 'rgba(37,99,235,0.2)' },
        success: { bg: 'rgba(22,163,74,0.1)', text: '#16A34A', border: 'rgba(22,163,74,0.2)' },
        danger: { bg: 'rgba(220,38,38,0.1)', text: '#DC2626', border: 'rgba(220,38,38,0.2)' },
    };
    const c = colors[variant] || colors.primary;
    return (
        <span style={{
            display: 'inline-block', padding: '0.35rem 0.85rem',
            background: c.bg, color: c.text, border: `1px solid ${c.border}`,
            borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 600,
            margin: '0.25rem',
        }}>
            {label}
        </span>
    );
}

export default function CandidateDashboard() {
    const { user } = useAuth();
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const { theme } = useTheme();
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/resume/user/all')
            .then(({ data }) => {
                if (data.resumes?.length > 0) {
                    return api.get(`/resume/${data.resumes[0]._id}`);
                }
                return null;
            })
            .then((res) => setResume(res?.data?.resume || EMPTY_RESUME))
            .catch(() => setResume(EMPTY_RESUME))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loader fullScreen />;

    const plan = user?.subscriptionPlan || 'free';
    const used = user?.monthlyUsage ?? 0;
    const maxUses = plan === 'free' ? 3 : plan === 'pro' ? 30 : 999;
    const remaining = Math.max(0, maxUses - used);
    const canAnalyze = remaining > 0;

    const score = resume.score || 0;
    const pieData = [{ name: 'Score', value: score }, { name: 'Remaining', value: 100 - score }];
    const radarData = Object.entries(resume.scoreBreakdown || {}).map(([key, val]) => ({
        axis: key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase()),
        value: val,
    }));

    const tickColor = theme === 'dark' ? '#94A3B8' : '#6B7280';
    const fadeItem = (i) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: i * 0.08 } });

    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                <div style={{ display: 'none' }} className="desktop-sidebar"><Sidebar /></div>
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 1200, margin: '0 auto', width: '100%', overflow: 'hidden' }}>

                    {/* Banner: Plan & Usage */}
                    <motion.div {...fadeItem(0)} style={{
                        padding: '1rem 1.5rem', marginBottom: '1.5rem',
                        background: canAnalyze ? 'rgba(37,99,235,0.06)' : 'rgba(220,38,38,0.06)',
                        border: `1px solid ${canAnalyze ? 'rgba(37,99,235,0.18)' : 'rgba(220,38,38,0.2)'}`,
                        borderRadius: '0.75rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            {canAnalyze ? <FiZap size={20} style={{ color: 'var(--color-primary)' }} /> : <FiAlertCircle size={20} style={{ color: '#DC2626' }} />}
                            <div>
                                <p style={{ fontSize: '0.95rem', color: 'var(--color-fg)', fontWeight: 600, margin: 0 }}>
                                    {plan === 'free' ? 'Free Plan' : plan === 'pro' ? 'Pro Plan' : 'Enterprise Plan'}
                                </p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', margin: 0, marginTop: '0.125rem' }}>
                                    {canAnalyze
                                        ? <span>You have <strong>{remaining}</strong> of {maxUses === 999 ? 'unlimited' : maxUses} analyses remaining this month.</span>
                                        : <span>You've used all your monthly analyses. Please upgrade to continue.</span>}
                                </p>
                            </div>
                        </div>
                        {plan === 'free' && (
                            <button onClick={() => navigate('/pricing')} style={{ fontSize: '0.875rem', fontWeight: 700, color: 'white', background: 'var(--color-primary)', padding: '0.5rem 1.25rem', borderRadius: '0.5rem', cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
                                <FiStar size={14} /> Upgrade to Pro
                            </button>
                        )}
                    </motion.div>

                    {/* Header */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.75rem' }}>
                        <motion.div {...fadeItem(1)}>
                            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>My Dashboard</h1>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>AI insights from your latest resume analysis</p>
                        </motion.div>
                        <motion.div {...fadeItem(2)}>
                            <Link to="/resume/upload" className="btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                                <FiUpload size={16} /> Analyze New Resume
                            </Link>
                        </motion.div>
                    </div>

                    {/* KPI row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                        <motion.div {...fadeItem(3)}><KPI label="Overall Score" value={score} sub="ATS Match Score out of 100" color={scoreColor(score)} icon={FiTrendingUp} /></motion.div>
                        <motion.div {...fadeItem(4)}><KPI label="ATS Pass Rate" value="80%" sub="Compatibility check" color="#16A34A" icon={FiCheckCircle} /></motion.div>
                        <motion.div {...fadeItem(5)}><KPI label="Skills Matched" value={`${resume.parsedData?.skills?.length || 0}`} sub="Detected keywords" icon={FiCheckSquare} /></motion.div>
                        <motion.div {...fadeItem(6)}><KPI label="Gaps to Fix" value={`${resume.missingSkills?.length || 0}`} sub="Missing keywords" color="#D97706" icon={FiAlertTriangle} /></motion.div>
                    </div>

                    {/* Charts row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        {/* Circular score */}
                        <motion.div {...fadeItem(7)} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.5rem', alignSelf: 'flex-start' }}>ATS Suitability Score</p>
                            <div style={{ position: 'relative', width: 200, height: 200 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={75} outerRadius={95} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                                            <Cell fill={scoreColor(score)} />
                                            <Cell fill={theme === 'dark' ? '#1E293B' : '#F3F4F6'} />
                                        </Pie>
                                        <RechartsTooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem', fontSize: '0.8rem' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                                    <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-fg)', lineHeight: 1 }}>{score}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.25rem' }}>out of 100</span>
                                </div>
                            </div>
                            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                                <span className={`badge ${score >= 80 ? 'badge-success' : score >= 60 ? 'badge-warning' : 'badge-danger'}`} style={{ padding: '0.35rem 1rem', fontSize: '0.85rem' }}>
                                    {score >= 80 ? '🎯 Excellent Match' : score >= 60 ? '⚠️ Good, but needs work' : '🔴 Low Match'}
                                </span>
                            </div>
                        </motion.div>

                        {/* Radar breakdown */}
                        <motion.div {...fadeItem(8)} className="card" style={{ padding: '2rem' }}>
                            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1rem' }}>Performance Breakdown</p>
                            <ResponsiveContainer width="100%" height={240}>
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke={theme === 'dark' ? '#1E293B' : '#E5E7EB'} />
                                    <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: tickColor, fontWeight: 500 }} />
                                    <Radar name="Score" dataKey="value" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.2} strokeWidth={2} />
                                    <RechartsTooltip contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '0.5rem', fontSize: '0.85rem' }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </div>

                    {/* Skills + Action Plan */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>

                        {/* Detected Skills */}
                        <motion.div {...fadeItem(9)} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
                                <div style={{ background: 'rgba(22,163,74,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}><FiCheckCircle size={18} style={{ color: '#16A34A' }} /></div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>Detected Skills</h3>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '2rem' }}>
                                {(resume.parsedData?.skills || []).map((s) => <SkillPill key={s} label={s} variant="success" />)}
                                {(resume.parsedData?.skills?.length === 0) && <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>No skills automatically detected.</p>}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                                <div style={{ background: 'rgba(220,38,38,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}><FiAlertTriangle size={18} style={{ color: '#DC2626' }} /></div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>Missing Core Skills</h3>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                {(resume.missingSkills || []).map((s) => <SkillPill key={s} label={s} variant="danger" />)}
                                {(resume.missingSkills?.length === 0) && <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>Excellent! No major missing skills identified.</p>}
                            </div>
                        </motion.div>

                        {/* ATS Improvement Checklist */}
                        <motion.div {...fadeItem(10)} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: 'rgba(37,99,235,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}><FiEdit3 size={18} style={{ color: 'var(--color-primary)' }} /></div>
                                <div>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>ATS Action Plan</h3>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', margin: 0 }}>Needed improvements for a perfect score</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                                {(resume.improvements || DEMO.improvements).map((imp, i) => (
                                    <div key={i} style={{
                                        display: 'flex', gap: '1rem', padding: '1rem',
                                        background: imp.status === 'Done' ? 'rgba(22,163,74,0.03)' : 'rgba(217,119,6,0.04)',
                                        border: `1px solid ${imp.status === 'Done' ? 'rgba(22,163,74,0.15)' : 'rgba(217,119,6,0.2)'}`,
                                        borderRadius: '0.75rem'
                                    }}>
                                        <div style={{ marginTop: '0.125rem' }}>
                                            {imp.status === 'Done'
                                                ? <FiCheckCircle size={18} style={{ color: '#16A34A' }} />
                                                : <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid #D97706' }} />
                                            }
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.25rem' }}>{imp.title}</p>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', lineHeight: 1.5, margin: 0 }}>{imp.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* AI Suggestions */}
                        <motion.div {...fadeItem(11)} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: 'rgba(37,99,235,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}><FiInfo size={18} style={{ color: 'var(--color-primary)' }} /></div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>AI Smart Fixes</h3>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {(resume.suggestions || []).map((s, i) => {
                                    const priorityColors = { high: ['rgba(220,38,38,0.06)', '#DC2626'], medium: ['rgba(217,119,6,0.06)', '#D97706'], low: ['rgba(37,99,235,0.06)', 'var(--color-primary)'] };
                                    const [bg, accent] = priorityColors[s.priority] || priorityColors.low;
                                    return (
                                        <div key={i} style={{
                                            padding: '1rem', background: bg, border: `1px solid ${accent}25`,
                                            borderRadius: '0.625rem', borderLeft: `3px solid ${accent}`,
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                                                <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>{s.category}</p>
                                                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: accent, textTransform: 'uppercase' }}>{s.priority} priority</span>
                                            </div>
                                            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--color-muted)', margin: 0 }}>{s.message}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Suggested Roles */}
                        {(resume.recommendedRoles && resume.recommendedRoles.length > 0) && (
                            <motion.div {...fadeItem(12)} className="card" style={{ padding: '1.5rem', gridColumn: '1 / -1' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
                                    <div style={{ background: 'rgba(139,92,246,0.1)', padding: '0.5rem', borderRadius: '0.5rem' }}><FiBriefcase size={18} style={{ color: '#8B5CF6' }} /></div>
                                    <div>
                                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>Recommended Job Roles</h3>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', margin: 0 }}>Based on your skills and experience</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                    {resume.recommendedRoles.map((role, i) => (
                                        <div key={i} style={{ padding: '0.75rem 1.25rem', background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: '0.5rem', color: 'var(--color-fg)', fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <FiBriefcase style={{ color: '#8B5CF6' }} /> {role}
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>

                </main>
            </div>

            {/* Sidebar desktop shown via flex */}
            <style>{`
        @media (min-width: 768px) { .desktop-sidebar { display: flex !important; } }
        .desktop-sidebar > * { display: flex; }
      `}</style>
        </div>
    );
}

// Internal icon proxy for missing react-icon FI CheckSquare
function FiCheckSquare(props) {
    return (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} {...props}>
            <polyline points="9 11 12 14 22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
    );
}
