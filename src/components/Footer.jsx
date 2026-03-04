import { Link } from 'react-router-dom';
import { FiTwitter, FiLinkedin, FiGithub, FiMail, FiArrowRight } from 'react-icons/fi';

const columns = [
    {
        title: 'Product',
        links: [
            { label: 'Features', href: '/#features' },
            { label: 'Pricing', href: '/#pricing' },
            { label: 'Changelog', href: '/#changelog' },
            { label: 'Integrations', href: '/#integrations' },
        ],
    },
    {
        title: 'Solutions',
        links: [
            { label: 'Candidates', href: '/#candidates' },
            { label: 'Recruiters', href: '/#recruiters' },
            { label: 'Enterprise', href: '/#enterprise' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Blog', href: '/#blog' },
            { label: 'Help Center', href: '/#help' },
            { label: 'Docs', href: '/#docs' },
            { label: 'API', href: '/#api' },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Privacy Policy', href: '/#privacy' },
            { label: 'Terms of Use', href: '/#terms' },
            { label: 'Cookie Policy', href: '/#cookies' },
            { label: 'GDPR', href: '/#gdpr' },
        ],
    },
];

export default function Footer() {
    return (
        <footer style={{
            background: 'var(--color-card)',
            borderTop: '1px solid var(--color-border)',
        }}>
            <div className="container-app" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>

                {/* Top row */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '2.5rem',
                }}>

                    {/* Brand column */}
                    <div style={{ gridColumn: 'span 2', minWidth: 200 }}>
                        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '1rem' }}>
                            <div style={{
                                width: 30, height: 30,
                                background: 'var(--color-primary)',
                                borderRadius: '0.4rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <span style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>H</span>
                            </div>
                            <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--color-fg)' }}>
                                HireSense<span style={{ color: 'var(--color-primary)' }}>AI</span>
                            </span>
                        </Link>
                        <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--color-muted)', marginBottom: '1.5rem', maxWidth: 280 }}>
                            Helping 150,000+ professionals land jobs faster with AI-powered resume optimization and intelligent recruiter tools.
                        </p>

                        {/* Newsletter */}
                        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.625rem' }}>
                            Stay in the loop
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem', maxWidth: 300 }}>
                            <input
                                type="email"
                                placeholder="you@company.com"
                                className="input-field"
                                style={{ flex: 1, padding: '0.5rem 0.875rem' }}
                            />
                            <button
                                className="btn-primary"
                                style={{ padding: '0.5rem 0.875rem', flexShrink: 0 }}
                                onClick={(e) => e.preventDefault()}
                            >
                                <FiArrowRight size={15} />
                            </button>
                        </div>
                    </div>

                    {/* Link columns */}
                    {columns.map((col) => (
                        <div key={col.title}>
                            <p style={{
                                fontSize: '0.75rem', fontWeight: 700,
                                color: 'var(--color-fg)',
                                textTransform: 'uppercase', letterSpacing: '0.08em',
                                marginBottom: '1rem',
                            }}>
                                {col.title}
                            </p>
                            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.href}
                                            style={{
                                                fontSize: '0.875rem',
                                                color: 'var(--color-muted)',
                                                textDecoration: 'none',
                                                transition: 'color 0.15s ease',
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom strip */}
                <div style={{
                    marginTop: '2.5rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                        © {new Date().getFullYear()} HireSense AI, Inc. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {[
                            { icon: FiTwitter, href: '#', label: 'Twitter' },
                            { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
                            { icon: FiGithub, href: '#', label: 'GitHub' },
                            { icon: FiMail, href: '#', label: 'Email' },
                        ].map(({ icon: Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                style={{
                                    color: 'var(--color-muted)',
                                    transition: 'color 0.15s ease',
                                    display: 'flex',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-muted)'}
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
