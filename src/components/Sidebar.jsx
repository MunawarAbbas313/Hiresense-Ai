import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiGrid, FiUpload, FiFileText, FiBarChart2, FiSettings,
    FiChevronLeft, FiChevronRight, FiZap, FiStar,
    FiHelpCircle, FiLogOut, FiUsers, FiFolder, FiShield
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const candidateLinks = [
    { to: '/dashboard', icon: FiGrid, label: 'Dashboard' },
    { to: '/resume/upload', icon: FiUpload, label: 'Analyze Resume' },
    { to: '/my-resumes', icon: FiFileText, label: 'My Resumes' },
    { to: '/candidate/analytics', icon: FiBarChart2, label: 'Analytics' },
    { to: '/candidate/ai-scoring', icon: FiZap, label: 'AI Scoring' },
    { to: '/candidate/help', icon: FiHelpCircle, label: 'Help Center' },
    { to: '/settings', icon: FiSettings, label: 'Settings' },
];

const recruiterLinks = [
    { to: '/recruiter/dashboard', icon: FiGrid, label: 'Overview' },
    { to: '/recruiter/projects', icon: FiFolder, label: 'Projects' },
    { to: '/recruiter/analytics', icon: FiBarChart2, label: 'Analytics' },
    { to: '/recruiter/help', icon: FiHelpCircle, label: 'Help Center' },
    { to: '/recruiter/settings', icon: FiSettings, label: 'Settings' },
];

const adminLinks = [
    { to: '/admin/dashboard', icon: FiShield, label: 'Admin Panel' },
    { to: '/features/analytics', icon: FiBarChart2, label: 'Analytics' },
    { to: '/settings', icon: FiSettings, label: 'Settings' },
];

const PLAN_COLORS = {
    free: { label: 'Free', color: '#6B7280', bg: 'rgba(107,114,128,0.1)' },
    pro: { label: 'Pro', color: '#D97706', bg: 'rgba(217,119,6,0.1)' },
    enterprise: { label: 'Enterprise', color: '#16A34A', bg: 'rgba(22,163,74,0.1)' },
};

const PLAN_USES = { free: 3, pro: 30, enterprise: 999 };

export default function Sidebar() {
    const { user, isAuthenticated, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    if (!isAuthenticated) return null;

    const role = user?.role || 'candidate';
    const links = role === 'admin' ? adminLinks : role === 'recruiter' ? recruiterLinks : candidateLinks;
    const plan = user?.subscriptionPlan || 'free';
    const planMeta = PLAN_COLORS[plan] || PLAN_COLORS.free;
    const usedCount = user?.monthlyUsage ?? 1;
    const maxUses = PLAN_USES[plan] ?? 3;
    const usagePct = Math.min((usedCount / maxUses) * 100, 100);
    const usageColor = usagePct >= 90 ? '#DC2626' : usagePct >= 65 ? '#D97706' : '#16A34A';

    const sidebarWidth = collapsed ? 64 : 224;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <aside style={{
            width: sidebarWidth,
            minHeight: 'calc(100vh - 68px)',
            background: 'var(--color-card)',
            borderRight: '1px solid var(--color-border)',
            display: 'flex', flexDirection: 'column',
            flexShrink: 0,
            transition: 'width 0.25s ease',
            position: 'sticky', top: 68,
            overflow: 'hidden',
        }}>

            {/* User avatar */}
            <div style={{
                padding: collapsed ? '1rem 0.75rem' : '1rem 1rem',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                transition: 'padding 0.25s ease', overflow: 'hidden',
            }}>
                <div style={{
                    width: 36, height: 36, flexShrink: 0,
                    background: 'var(--color-primary)', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: '0.9rem',
                }}>
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-fg)', margin: 0 }}>{user?.name || 'User'}</p>
                            <p style={{ fontSize: '0.72rem', color: 'var(--color-muted)', textTransform: 'capitalize', margin: 0 }}>{role}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '0.75rem 0.5rem', overflowY: 'auto' }}>
                {links.map(({ to, icon: Icon, label }) => {
                    const isActive = location.pathname === to || location.pathname.startsWith(to + '/');
                    return (
                        <NavLink
                            key={to} to={to}
                            title={collapsed ? label : undefined}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                padding: '0.625rem 0.75rem', borderRadius: '0.5rem',
                                marginBottom: '0.2rem', textDecoration: 'none',
                                fontWeight: 500, fontSize: '0.875rem',
                                transition: 'background 0.15s ease, color 0.15s ease',
                                background: isActive ? 'var(--color-primary)' : 'transparent',
                                color: isActive ? 'white' : 'var(--color-muted)',
                                boxShadow: isActive ? '0 2px 8px rgba(37,99,235,0.25)' : 'none',
                                whiteSpace: 'nowrap', overflow: 'hidden',
                            }}
                            onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.background = 'var(--color-subtle)'; e.currentTarget.style.color = 'var(--color-fg)'; } }}
                            onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-muted)'; } }}
                        >
                            <Icon size={17} style={{ flexShrink: 0 }} />
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                                        {label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </NavLink>
                    );
                })}
            </nav>

            {/* Usage meter */}
            <AnimatePresence>
                {!collapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ margin: '0 0.5rem', padding: '0.875rem', background: 'var(--color-subtle)', border: '1px solid var(--color-border)', borderRadius: '0.625rem' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Monthly Usage</span>
                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: usageColor }}>{usedCount}/{maxUses === 999 ? '∞' : maxUses}</span>
                        </div>
                        {plan !== 'enterprise' && (
                            <div style={{ height: 5, background: 'var(--color-border)', borderRadius: 99, overflow: 'hidden', marginBottom: '0.625rem' }}>
                                <div style={{ height: '100%', width: `${usagePct}%`, background: usageColor, borderRadius: 99, transition: 'width 0.5s ease' }} />
                            </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.72rem', padding: '0.15rem 0.5rem', background: planMeta.bg, color: planMeta.color, borderRadius: '9999px', fontWeight: 700 }}>
                                {planMeta.label}
                            </span>
                            {plan === 'free' && (
                                <button
                                    onClick={() => navigate('/pricing')}
                                    style={{ fontSize: '0.7rem', color: 'var(--color-primary)', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                                >
                                    <FiStar size={10} /> Upgrade
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Logout button */}
            <button
                onClick={handleLogout}
                title="Sign out"
                style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem',
                    margin: '0.5rem',
                    background: 'transparent', border: '1px solid var(--color-border)',
                    borderRadius: '0.5rem', cursor: 'pointer',
                    color: 'var(--color-danger)',
                    fontSize: '0.875rem', fontWeight: 600,
                    transition: 'background 0.15s ease',
                    whiteSpace: 'nowrap', overflow: 'hidden',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(220,38,38,0.07)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
                <FiLogOut size={17} style={{ flexShrink: 0 }} />
                <AnimatePresence>
                    {!collapsed && (
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                            Sign out
                        </motion.span>
                    )}
                </AnimatePresence>
            </button>

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed((c) => !c)}
                title={collapsed ? 'Expand' : 'Collapse'}
                style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 0.5rem 0.5rem',
                    padding: '0.5rem',
                    background: 'var(--color-subtle)', border: '1px solid var(--color-border)',
                    borderRadius: '0.5rem', cursor: 'pointer',
                    color: 'var(--color-muted)',
                    transition: 'background 0.15s ease, color 0.15s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
            >
                {collapsed ? <FiChevronRight size={16} /> : <FiChevronLeft size={16} />}
            </button>
        </aside>
    );
}
