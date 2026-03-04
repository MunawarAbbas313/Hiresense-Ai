import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiArrowRight } from 'react-icons/fi';

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: d } });

const FEATURED = {
    category: 'Career Strategy',
    readTime: '7 min read',
    title: 'The ATS Black Hole: Why 98% of Resumes Never Get Seen (And How to Fix Yours)',
    excerpt: "Most applicants blame the job market. The real issue is that their resume never makes it past automated screening. Here's exactly how ATS systems score resumes — and the 5 things you can fix today.",
    author: 'Dr. Sarah Chen',
    date: 'Feb 20, 2026',
};

const POSTS = [
    {
        category: 'AI & Hiring', reading: '5 min',
        title: 'How AI Is Transforming the Recruiter Workflow in 2026',
        excerpt: 'Recruiter AI tools are moving beyond sourcing into scoring, scheduling, and even predicting culture fit.',
        date: 'Feb 18, 2026',
    },
    {
        category: 'Resume Tips', reading: '4 min',
        title: '10 Power Verbs That Make Recruiters Stop Scrolling',
        excerpt: 'Word choice matters more than you think. These 10 verbs signal results and leadership instantly.',
        date: 'Feb 15, 2026',
    },
    {
        category: 'Job Search', reading: '6 min',
        title: 'The Networking Playbook for Introverts in 2026',
        excerpt: "Networking doesn't have to mean awkward conferences. Here's a low-pressure approach that actually works.",
        date: 'Feb 12, 2026',
    },
    {
        category: 'AI & Hiring', reading: '3 min',
        title: 'GPT-5 in Hiring: What Candidates Need to Know Right Now',
        excerpt: 'Companies are using large language models to screen candidates. Understanding this changes how you apply.',
        date: 'Feb 9, 2026',
    },
    {
        category: 'Resume Tips', reading: '5 min',
        title: 'The Perfect Resume Length: Data from 200k Submissions',
        excerpt: 'Our analysis of 200,000 resumes reveals the surprising truth about 1-page vs 2-page formats.',
        date: 'Feb 6, 2026',
    },
    {
        category: 'Enterprise', reading: '8 min',
        title: 'Building a Bias-Free Hiring Pipeline with AI Assessment',
        excerpt: 'A step-by-step framework enterprise HR teams use to reduce unconscious bias in early screening.',
        date: 'Feb 3, 2026',
    },
];

const CATS = ['All', 'Resume Tips', 'AI & Hiring', 'Job Search', 'Enterprise'];

export default function Blog() {
    const [activecat, setActiveCat] = useState('All');

    const filtered = activecat === 'All' ? POSTS : POSTS.filter((p) => p.category === activecat);

    return (
        <main style={{ background: 'var(--color-bg)' }}>
            {/* Hero featured post */}
            <section style={{ padding: '3rem 0 0' }}>
                <div className="container-app">
                    <motion.div {...fadeUp(0)} className="card card-hover" style={{ overflow: 'hidden', cursor: 'pointer' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', minHeight: 280 }}>

                            {/* Left – colored panel */}
                            <div style={{
                                background: 'var(--color-primary)',
                                padding: '3rem',
                                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                                position: 'relative', overflow: 'hidden',
                            }}>
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='3'/%3E%3C/g%3E%3C/svg%3E\")",
                                }} />
                                <div style={{ position: 'relative' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                        <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.2)', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, color: 'white' }}>Featured</span>
                                        <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.12)', borderRadius: '9999px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>{FEATURED.category}</span>
                                    </div>
                                    <h2 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 800, color: 'white', lineHeight: 1.25, marginBottom: '0.875rem', letterSpacing: '-0.02em' }}>
                                        {FEATURED.title}
                                    </h2>
                                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                                        {FEATURED.excerpt}
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', flexWrap: 'wrap' }}>
                                        <span>{FEATURED.author}</span>
                                        <span>·</span>
                                        <span>{FEATURED.date}</span>
                                        <span>·</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <FiClock size={12} /> {FEATURED.readTime}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Right – excerpt + CTA */}
                            <div style={{ padding: '3rem', background: 'var(--color-card)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <p style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--color-muted)', marginBottom: '1.5rem' }}>
                                    We analyzed 1.8 million job applications and discovered that 98% of resumes are automatically rejected — before a human ever sees them. The fix is simpler than you think...
                                </p>
                                <Link to="#" className="btn-primary" style={{ alignSelf: 'flex-start', fontSize: '0.875rem' }}>
                                    Read full article <FiArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Category filter */}
            <section style={{ padding: '2.5rem 0 1rem' }}>
                <div className="container-app">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {CATS.map((c) => {
                            const active = c === activecat;
                            return (
                                <button
                                    key={c}
                                    onClick={() => setActiveCat(c)}
                                    style={{
                                        padding: '0.375rem 1rem',
                                        background: active ? 'var(--color-primary)' : 'var(--color-subtle)',
                                        color: active ? 'white' : 'var(--color-muted)',
                                        border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                        borderRadius: '9999px',
                                        fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                                        transition: 'all 0.15s ease',
                                    }}
                                >
                                    {c}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Posts grid */}
            <section style={{ padding: '1rem 0 5rem' }}>
                <div className="container-app">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {filtered.map((post, i) => (
                            <motion.div
                                key={`${post.title}-${i}`}
                                {...fadeUp(i * 0.07)}
                                className="card card-hover"
                                style={{ padding: '1.75rem', cursor: 'pointer' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{post.category}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <FiClock size={11} /> {post.reading}
                                    </span>
                                </div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-fg)', lineHeight: 1.35, marginBottom: '0.625rem' }}>
                                    {post.title}
                                </h3>
                                <p style={{ fontSize: '0.85rem', lineHeight: 1.65, color: 'var(--color-muted)', marginBottom: '1rem' }}>
                                    {post.excerpt}
                                </p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>{post.date}</span>
                                    <Link
                                        to="#"
                                        style={{
                                            fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600,
                                            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem',
                                        }}
                                    >
                                        Read <FiArrowRight size={13} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
