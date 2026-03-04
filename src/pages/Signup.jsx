import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

const BENEFITS = [
    'AI resume scoring against real ATS',
    'Actionable keyword gap analysis',
    'Track applications in one place',
    'Connect with top companies',
];

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('candidate');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) return setError('Password must be at least 6 characters.');
        setLoading(true);
        try {
            await signup(email, password, name, role);
            setTimeout(() => {
                navigate(role === 'recruiter' ? '/recruiter/dashboard' : '/dashboard');
            }, 100);
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100dvh', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

            {/* ── Left: Form ── */}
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
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-fg)', marginBottom: '0.375rem', letterSpacing: '-0.02em' }}>Create your account</h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                            Already have one?{' '}
                            <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in →</Link>
                        </p>
                    </div>

                    {/* Role tabs */}
                    <div style={{
                        display: 'flex', background: 'var(--color-subtle)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '0.625rem', padding: '0.25rem',
                        marginBottom: '1.5rem',
                    }}>
                        {['candidate', 'recruiter'].map((r) => (
                            <button
                                key={r} type="button"
                                onClick={() => setRole(r)}
                                style={{
                                    flex: 1, padding: '0.625rem',
                                    borderRadius: '0.5rem', border: 'none', cursor: 'pointer',
                                    fontWeight: 600, fontSize: '0.875rem',
                                    transition: 'all 0.2s ease',
                                    background: role === r ? 'var(--color-card)' : 'transparent',
                                    color: role === r ? 'var(--color-fg)' : 'var(--color-muted)',
                                    boxShadow: role === r ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                                    textTransform: 'capitalize',
                                }}
                            >
                                {r}
                            </button>
                        ))}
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
                                marginBottom: '1.25rem', fontWeight: 500,
                            }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Full name</label>
                            <div style={{ position: 'relative' }}>
                                <FiUser size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)', pointerEvents: 'none' }} />
                                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className="input-field" style={{ paddingLeft: '2.5rem' }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Email address</label>
                            <div style={{ position: 'relative' }}>
                                <FiMail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)', pointerEvents: 'none' }} />
                                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="input-field" style={{ paddingLeft: '2.5rem' }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.375rem' }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <FiLock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)', pointerEvents: 'none' }} />
                                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" className="input-field" style={{ paddingLeft: '2.5rem' }} />
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem' }}>
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                                    Creating account…
                                </span>
                            ) : (
                                <>Create {role} account <FiArrowRight size={15} /></>
                            )}
                        </button>

                        <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', textAlign: 'center', marginTop: '0.25rem' }}>
                            By signing up you agree to our{' '}
                            <Link to="#" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Terms</Link>
                            {' '}and{' '}
                            <Link to="#" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Privacy Policy</Link>.
                        </p>
                    </form>
                </motion.div>
            </div>

            {/* ── Right: Visual ── */}
            <div style={{
                background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, var(--color-primary-dark) 100%)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                padding: '3rem 2.5rem',
                position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
                }} />
                <div style={{ position: 'relative' }}>
                    <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        Start building your<br />winning career today.
                    </h2>
                    <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                        Join 150,000+ professionals who transformed their job search with AI-powered insights.
                    </p>

                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {BENEFITS.map((b) => (
                            <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <FiCheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, marginTop: 2 }} />
                                <span style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.85)', fontWeight: 500, lineHeight: 1.5 }}>{b}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Plan badge */}
                    <div style={{
                        marginTop: '2.5rem',
                        padding: '1.25rem 1.5rem',
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '0.875rem',
                    }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.375rem' }}>Free plan includes</p>
                        <p style={{ fontSize: '0.9375rem', color: 'white', fontWeight: 500, lineHeight: 1.6 }}>
                            5 resume analyses · ATS check · Keyword gap report · No credit card needed
                        </p>
                    </div>
                </div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}
