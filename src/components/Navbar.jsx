import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiSun, FiMoon, FiMenu, FiX, FiChevronDown,
    FiLayers, FiBriefcase, FiBookOpen, FiUsers, FiLogOut, FiUser
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
    {
        label: 'Product',
        icon: FiLayers,
        children: [
            { name: 'Resume Optimizer', href: '/features/resume-optimizer' },
            { name: 'AI Scoring', href: '/features/ai-scoring' },
            { name: 'Analytics', href: '/features/analytics' },
        ],
    },
    {
        label: 'Solutions',
        icon: FiBriefcase,
        children: [
            { name: 'For Candidates', href: '/solutions/candidates' },
            { name: 'For Recruiters', href: '/solutions/recruiters' },
            { name: 'Enterprise', href: '/solutions/enterprise' },
        ],
    },
    {
        label: 'Resources',
        icon: FiBookOpen,
        children: [
            { name: 'Blog', href: '/blog' },
            { name: 'Help Center', href: '/help' },
            { name: 'Docs', href: '/docs' },
        ],
    },
    {
        label: 'Company',
        icon: FiUsers,
        children: [
            { name: 'About Us', href: '/about' },
            { name: 'Contact', href: '/contact' },
        ],
    },
];

/* ── Dropdown ──────────────────────────────────────────── */
function Dropdown({ items, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 210,
                zIndex: 200,
            }}
        >
            <div
                style={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '0.75rem',
                    boxShadow: '0 20px 40px -8px rgba(0,0,0,0.18)',
                    padding: '0.375rem',
                    backdropFilter: 'blur(12px)',
                }}
            >
                {items.map((item) => (
                    <Link
                        key={item.name}
                        to={item.href}
                        onClick={onClose}
                        style={{
                            display: 'block',
                            padding: '0.625rem 0.875rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            color: 'var(--color-fg)',
                            textDecoration: 'none',
                            transition: 'background 0.15s ease, color 0.15s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--color-subtle)';
                            e.currentTarget.style.color = 'var(--color-primary)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--color-fg)';
                        }}
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </motion.div>
    );
}

/* ── Navbar ────────────────────────────────────────────── */
export default function Navbar() {
    const { isAuthenticated, logout, user } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [openMenu, setOpenMenu] = useState(null);      // label string
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [expandedItem, setExpandedItem] = useState(null); // mobile accordion
    const location = useLocation();
    const closeTimer = useRef(null);

    /* Scroll detection */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    /* Close drawer on navigation */
    useEffect(() => {
        setDrawerOpen(false);
        setOpenMenu(null);
    }, [location.pathname]);

    /* Prevent body scroll when drawer open */
    useEffect(() => {
        document.body.style.overflow = drawerOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [drawerOpen]);

    const handleMenuEnter = (label) => {
        clearTimeout(closeTimer.current);
        setOpenMenu(label);
    };

    const handleMenuLeave = () => {
        closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
    };

    const navStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        background: scrolled ? 'var(--color-card)' : 'var(--color-bg)',
        borderBottom: `1px solid ${scrolled ? 'var(--color-border)' : 'transparent'}`,
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,0.06)' : 'none',
    };

    return (
        <>
            <nav style={navStyle}>
                <div className="container-app" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

                    {/* ── Logo ── */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', flexShrink: 0 }}>
                        <div style={{
                            width: 32, height: 32,
                            background: 'var(--color-primary)',
                            borderRadius: '0.5rem',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <span style={{ color: 'white', fontWeight: 800, fontSize: '1.1rem' }}>H</span>
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-fg)', letterSpacing: '-0.02em' }}>
                            HireSense<span style={{ color: 'var(--color-primary)' }}>AI</span>
                        </span>
                    </Link>

                    {/* ── Desktop Center Links ── */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
                        {NAV_LINKS.map((item) => (
                            <div
                                key={item.label}
                                style={{ position: 'relative' }}
                                onMouseEnter={() => handleMenuEnter(item.label)}
                                onMouseLeave={handleMenuLeave}
                            >
                                <button
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '5px',
                                        padding: '0.5rem 0.75rem',
                                        background: 'transparent', border: 'none', cursor: 'pointer',
                                        fontSize: '0.875rem', fontWeight: 500,
                                        color: openMenu === item.label ? 'var(--color-primary)' : 'var(--color-muted)',
                                        borderRadius: '0.5rem',
                                        transition: 'color 0.15s ease',
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-fg)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = openMenu === item.label ? 'var(--color-primary)' : 'var(--color-muted)'}
                                >
                                    {item.label}
                                    <FiChevronDown
                                        style={{
                                            width: 13, height: 13,
                                            transform: openMenu === item.label ? 'rotate(180deg)' : 'rotate(0)',
                                            transition: 'transform 0.2s ease'
                                        }}
                                    />
                                </button>
                                <AnimatePresence>
                                    {openMenu === item.label && (
                                        <Dropdown items={item.children} onClose={() => setOpenMenu(null)} />
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* ── Desktop Right Actions ── */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="desktop-nav">
                        {/* Theme toggle */}
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                width: 36, height: 36,
                                background: 'var(--color-subtle)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '0.5rem',
                                color: 'var(--color-muted)',
                                cursor: 'pointer',
                                transition: 'background 0.2s ease, color 0.2s ease',
                                flexShrink: 0,
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-muted)'; }}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={theme}
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.18 }}
                                    style={{ display: 'flex' }}
                                >
                                    {theme === 'dark' ? <FiMoon size={16} /> : <FiSun size={16} />}
                                </motion.span>
                            </AnimatePresence>
                        </button>

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to={user?.role === 'recruiter' ? '/recruiter/dashboard' : user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                                    className="btn-secondary"
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={logout}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '0.375rem',
                                        padding: '0.5rem 1rem',
                                        background: 'transparent', border: 'none', cursor: 'pointer',
                                        color: 'var(--color-danger)', fontSize: '0.875rem', fontWeight: 600,
                                    }}
                                >
                                    <FiLogOut size={15} /> Sign out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-secondary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>Sign in</Link>
                                <Link to="/signup" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>Get started</Link>
                            </>
                        )}
                    </div>

                    {/* ── Mobile right (theme + hamburger) ── */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="mobile-nav-actions">
                        <button
                            onClick={toggleTheme}
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                width: 36, height: 36,
                                background: 'var(--color-subtle)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '0.5rem',
                                color: 'var(--color-muted)',
                                cursor: 'pointer',
                            }}
                        >
                            {theme === 'dark' ? <FiMoon size={16} /> : <FiSun size={16} />}
                        </button>
                        <button
                            onClick={() => setDrawerOpen(true)}
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                width: 36, height: 36,
                                background: 'var(--color-subtle)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '0.5rem',
                                color: 'var(--color-fg)',
                                cursor: 'pointer',
                            }}
                        >
                            <FiMenu size={18} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── Spacer ── */}
            <div style={{ height: 68 }} />

            {/* ── Mobile Drawer ── */}
            <AnimatePresence>
                {drawerOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setDrawerOpen(false)}
                            style={{
                                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                                backdropFilter: 'blur(4px)', zIndex: 200,
                            }}
                        />
                        <motion.aside
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
                            style={{
                                position: 'fixed', top: 0, right: 0, bottom: 0,
                                width: 'min(340px, 85vw)',
                                background: 'var(--color-card)',
                                borderLeft: '1px solid var(--color-border)',
                                zIndex: 201,
                                overflowY: 'auto',
                                display: 'flex', flexDirection: 'column',
                            }}
                        >
                            {/* Drawer header */}
                            <div style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '1.25rem 1.5rem',
                                borderBottom: '1px solid var(--color-border)',
                            }}>
                                <span style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-fg)' }}>
                                    HireSense<span style={{ color: 'var(--color-primary)' }}>AI</span>
                                </span>
                                <button
                                    onClick={() => setDrawerOpen(false)}
                                    style={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        width: 32, height: 32,
                                        background: 'var(--color-subtle)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer', color: 'var(--color-fg)',
                                    }}
                                >
                                    <FiX size={16} />
                                </button>
                            </div>

                            {/* Drawer links */}
                            <div style={{ flex: 1, padding: '1rem 1rem' }}>
                                {NAV_LINKS.map((item) => (
                                    <div key={item.label} style={{ marginBottom: '0.25rem' }}>
                                        <button
                                            onClick={() => setExpandedItem(expandedItem === item.label ? null : item.label)}
                                            style={{
                                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                                width: '100%', padding: '0.75rem 0.875rem',
                                                background: expandedItem === item.label ? 'var(--color-subtle)' : 'transparent',
                                                border: 'none', borderRadius: '0.5rem',
                                                color: 'var(--color-fg)', fontWeight: 600, fontSize: '0.9rem',
                                                cursor: 'pointer',
                                            }}
                                        >
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <item.icon size={16} style={{ color: 'var(--color-primary)' }} />
                                                {item.label}
                                            </span>
                                            <FiChevronDown
                                                size={14}
                                                style={{
                                                    color: 'var(--color-muted)',
                                                    transform: expandedItem === item.label ? 'rotate(180deg)' : 'rotate(0)',
                                                    transition: 'transform 0.2s ease',
                                                }}
                                            />
                                        </button>
                                        <AnimatePresence>
                                            {expandedItem === item.label && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    style={{ overflow: 'hidden' }}
                                                >
                                                    <div style={{ paddingLeft: '1.5rem', paddingTop: '0.25rem', paddingBottom: '0.5rem' }}>
                                                        {item.children.map((child) => (
                                                            <Link
                                                                key={child.name}
                                                                to={child.href}
                                                                onClick={() => setDrawerOpen(false)}
                                                                style={{
                                                                    display: 'block', padding: '0.5rem 0.75rem',
                                                                    color: 'var(--color-muted)', fontSize: '0.875rem', fontWeight: 500,
                                                                    textDecoration: 'none', borderRadius: '0.5rem',
                                                                    transition: 'color 0.15s ease',
                                                                }}
                                                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
                                                            >
                                                                {child.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>

                            {/* Drawer footer actions */}
                            <div style={{ padding: '1rem 1rem 1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            to={user?.role === 'recruiter' ? '/recruiter/dashboard' : '/dashboard'}
                                            onClick={() => setDrawerOpen(false)}
                                            className="btn-secondary"
                                            style={{ justifyContent: 'center' }}
                                        >
                                            <FiUser size={15} /> Dashboard
                                        </Link>
                                        <button onClick={() => { logout(); setDrawerOpen(false); }} style={{
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
                                            padding: '0.75rem', border: 'none', background: 'transparent',
                                            color: 'var(--color-danger)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
                                        }}>
                                            <FiLogOut size={15} /> Sign out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" onClick={() => setDrawerOpen(false)} className="btn-secondary" style={{ justifyContent: 'center' }}>Sign in</Link>
                                        <Link to="/signup" onClick={() => setDrawerOpen(false)} className="btn-primary" style={{ justifyContent: 'center' }}>Get started free</Link>
                                    </>
                                )}
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* ── Responsive styles ── */}
            <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .mobile-nav-actions { display: none !important; }
        }
        @media (max-width: 1023px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-actions { display: flex !important; }
        }
      `}</style>
        </>
    );
}
