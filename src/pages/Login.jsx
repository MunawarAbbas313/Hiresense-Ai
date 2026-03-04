import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FiGithub } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const PERKS = [
    'AI-powered resume scoring',
    'ATS keyword gap analysis',
    'Line-by-line rewrite suggestions',
    'Real-time job match tracking',
];

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { role } = await login(email, password);
            setTimeout(() => {
                if (role === 'admin') navigate('/admin/dashboard');
                else if (role === 'recruiter') navigate('/recruiter/dashboard');
                else navigate('/dashboard');
            }, 100);
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid email or password.');
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100dvh', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

            {/* ── Left: Visual ── */}
            <div style={{
                background: 'linear-gradient(135deg, #1e3a5f 0%, var(--color-primary) 60%, #1D4ED8 100%)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                padding: '3rem 2.5rem',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* Pattern overlay */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
                }} />
                <div style={{ position: 'relative' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '2.5rem' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '0.4rem', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>H</span>
                        </div>
                        <span style={{ color: 'white', fontWeight: 800, fontSize: '1.125rem' }}>HireSenseAI</span>
                    </Link>

                    <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        Welcome back to your command center.
                    </h2>
                    <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                        Pick up exactly where you left off — your AI-powered insights are waiting.
                    </p>

                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                        {PERKS.map((perk) => (
                            <li key={perk} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <svg width="10" height="8" fill="none" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                                <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{perk}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Avatars */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2.5rem' }}>
                        <div style={{ display: 'flex' }}>
                            {[1, 2, 3, 4].map((n) => (
                                <img key={n} src={`https://i.pravatar.cc/36?img=${n + 10}`} alt="" style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', marginLeft: n === 1 ? 0 : -8 }} />
                            ))}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Joined by 150,000+ users</p>
                    </div>
                </div>
            </div>

            {/* ── Right: Form ── */}
            <div style={{
                background: 'var(--color-bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '2rem',
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ width: '100%', maxWidth: 420 }}
                >
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-fg)', marginBottom: '0.375rem', letterSpacing: '-0.02em' }}>Sign in</h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                            New to HireSense?{' '}
                            <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>Create an account →</Link>
                        </p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                            style={{
                                padding: '0.875rem 1rem',
                                background: 'rgba(220,38,38,0.08)',
                                border: '1px solid rgba(220,38,38,0.2)',
                                borderRadius: '0.625rem',
                                fontSize: '0.875rem', color: 'var(--color-danger)',
                                marginBottom: '1.25rem',
                                fontWeight: 500,
                            }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Email address</label>
                            <div style={{ position: 'relative' }}>
                                <FiMail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)', pointerEvents: 'none' }} />
                                <input
                                    type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    className="input-field"
                                    style={{ paddingLeft: '2.5rem' }}
                                />
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)' }}>Password</label>
                                <Link to="#" style={{ fontSize: '0.8rem', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 500 }}>Forgot?</Link>
                            </div>
                            <div style={{ position: 'relative' }}>
                                <FiLock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)', pointerEvents: 'none' }} />
                                <input
                                    type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="input-field"
                                    style={{ paddingLeft: '2.5rem' }}
                                />
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}>
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                                    Signing in…
                                </span>
                            ) : (
                                <>Sign in <FiArrowRight size={15} /></>
                            )}
                        </button>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
                        <span style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>or continue with</span>
                        <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <button className="btn-secondary" style={{ justifyContent: 'center', gap: '0.5rem' }}>
                            <FcGoogle size={18} /> Google
                        </button>
                        <button className="btn-secondary" style={{ justifyContent: 'center', gap: '0.5rem' }}>
                            <FiGithub size={17} /> GitHub
                        </button>
                    </div>
                </motion.div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}
