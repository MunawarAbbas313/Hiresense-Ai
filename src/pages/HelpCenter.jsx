import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiChevronDown, FiChevronRight, FiBook, FiUpload, FiBarChart2, FiSettings, FiShield, FiZap } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: d } });

const CATS = [
    { icon: FiUpload, title: 'Getting Started', count: 8, articles: ['How to upload your resume', 'Understanding your score', 'Setting up your profile', 'Connecting job listings'] },
    { icon: FiBarChart2, title: 'Scoring & Analytics', count: 12, articles: ['What each score dimension means', 'How to improve ATS compatibility', 'Understanding keyword gaps', 'Benchmark comparison'] },
    { icon: FiZap, title: 'AI Features', count: 9, articles: ['Using the AI rewrite assistant', 'Chatbot support guide', 'AI tip priorities explained', 'Tailoring per job role'] },
    { icon: FiSettings, title: 'Account & Billing', count: 6, articles: ['Managing your subscription', 'Upgrading to Pro', 'Cancellation & refunds', 'Invoice downloads'] },
    { icon: FiShield, title: 'Privacy & Security', count: 5, articles: ['How we store your data', 'Deleting your account', 'GDPR compliance', 'Two-factor authentication'] },
    { icon: FiBook, title: 'For Recruiters', count: 7, articles: ['Creating a project', 'Inviting candidates', 'Setting scoring criteria', 'Exporting candidate reports'] },
];

export default function HelpCenter() {
    const [search, setSearch] = useState('');
    const [expanded, setExpanded] = useState(null);

    const filtered = CATS.flatMap(c => c.articles.map(a => ({ cat: c.title, a }))).filter(({ a }) => a.toLowerCase().includes(search.toLowerCase()));

    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero search */}
            <section style={{ padding: '4rem 0 3rem', background: 'var(--color-primary)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/svg%3E")` }} />
                <div className="container-app" style={{ textAlign: 'center', position: 'relative' }}>
                    <motion.h1 {...fadeUp(0)} style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 900, color: 'white', marginBottom: '0.875rem', letterSpacing: '-0.02em' }}>
                        How can we help you?
                    </motion.h1>
                    <motion.p {...fadeUp(0.1)} style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.0625rem', marginBottom: '1.75rem' }}>
                        Search our knowledge base or browse by topic below.
                    </motion.p>
                    <motion.div {...fadeUp(0.15)} style={{ maxWidth: 520, margin: '0 auto', position: 'relative' }}>
                        <FiSearch size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                        <input
                            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search help articles…"
                            style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem', borderRadius: '0.75rem', border: 'none', fontSize: '1rem', outline: 'none', background: 'white', color: '#111827' }}
                        />
                    </motion.div>

                    {/* Search results dropdown */}
                    {search && (
                        <div style={{ maxWidth: 520, margin: '0.5rem auto 0', background: 'white', borderRadius: '0.75rem', boxShadow: '0 12px 32px rgba(0,0,0,0.15)', textAlign: 'left', overflow: 'hidden' }}>
                            {filtered.slice(0, 6).map(({ cat, a }, i) => (
                                <div key={i} style={{ padding: '0.75rem 1rem', borderBottom: i < filtered.length - 1 ? '1px solid #F3F4F6' : 'none', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'background 0.1s ease' }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                                >
                                    <FiChevronRight size={14} style={{ color: '#6B7280', flexShrink: 0 }} />
                                    <div>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111827', margin: 0 }}>{a}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: 0 }}>{cat}</p>
                                    </div>
                                </div>
                            ))}
                            {filtered.length === 0 && <div style={{ padding: '1.25rem 1rem', fontSize: '0.875rem', color: '#6B7280' }}>No results found for "{search}"</div>}
                        </div>
                    )}
                </div>
            </section>

            {/* Categories grid */}
            <section style={{ padding: '3rem 0 5rem' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                        {CATS.map((cat, ci) => (
                            <motion.div key={ci} {...fadeUp(ci * 0.07)} className="card" style={{ overflow: 'hidden' }}>
                                <button
                                    onClick={() => setExpanded(expanded === ci ? null : ci)}
                                    style={{ width: '100%', padding: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}
                                >
                                    <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', flexShrink: 0 }}><cat.icon size={20} /></div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>{cat.title}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', margin: 0 }}>{cat.count} articles</p>
                                    </div>
                                    <FiChevronDown size={16} style={{ color: 'var(--color-muted)', transform: expanded === ci ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease', flexShrink: 0 }} />
                                </button>
                                <AnimatePresence initial={false}>
                                    {expanded === ci && (
                                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.22 }} style={{ overflow: 'hidden' }}>
                                            <div style={{ padding: '0 1.5rem 1.25rem', borderTop: '1px solid var(--color-border)' }}>
                                                <ul style={{ listStyle: 'none', margin: 0, padding: '0.75rem 0 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                    {cat.articles.map((a, ai) => (
                                                        <li key={ai}>
                                                            <a href="#" style={{ fontSize: '0.875rem', color: 'var(--color-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.15s ease' }}
                                                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
                                                            >
                                                                <FiChevronRight size={12} /> {a}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
