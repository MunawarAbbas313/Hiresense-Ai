import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiFileText, FiDownload, FiTrash2, FiEye, FiClock, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Loader from '../../components/Loader';

const DEMO_RESUMES = [
    { _id: '1', fileName: 'Software_Engineer_Resume_2025.pdf', uploadDate: new Date().toISOString(), score: 84, status: 'Analyzed' },
    { _id: '2', fileName: 'Frontend_Dev_Resume_Old.pdf', uploadDate: new Date(Date.now() - 86400000 * 5).toISOString(), score: 62, status: 'Analyzed' },
    { _id: '3', fileName: 'React_Developer_Draft.docx', uploadDate: new Date(Date.now() - 86400000 * 12).toISOString(), score: 45, status: 'Analyzed' },
];

export default function MyResumes() {
    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/resume/user/all')
            .then(({ data }) => setResumes(data.resumes || DEMO_RESUMES))
            .catch(() => setResumes(DEMO_RESUMES))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loader fullScreen />;

    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                <div style={{ display: 'none' }} className="desktop-sidebar"><Sidebar /></div>
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 1200, margin: '0 auto', width: '100%' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem' }}>My Resumes</h1>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>History of your uploaded resumes and their ATS scores</p>
                        </div>
                        <Link to="/resume/upload" className="btn-primary" style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem' }}>
                            Upload New
                        </Link>
                    </div>

                    <div className="card" style={{ overflow: 'hidden' }}>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', minWidth: 600, borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead style={{ background: 'var(--color-subtle)', borderBottom: '1px solid var(--color-border)' }}>
                                    <tr>
                                        <th style={{ padding: '1rem 1.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-muted)', textTransform: 'uppercase' }}>Document</th>
                                        <th style={{ padding: '1rem 1.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-muted)', textTransform: 'uppercase' }}>Date</th>
                                        <th style={{ padding: '1rem 1.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-muted)', textTransform: 'uppercase' }}>Score</th>
                                        <th style={{ padding: '1rem 1.5rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {resumes.map((resume, i) => (
                                        <motion.tr
                                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                            key={resume._id}
                                            style={{ borderBottom: '1px solid var(--color-border)' }}
                                        >
                                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <div style={{ padding: '0.5rem', background: 'var(--color-subtle)', borderRadius: '0.5rem' }}>
                                                        <FiFileText size={18} style={{ color: 'var(--color-primary)' }} />
                                                    </div>
                                                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-fg)' }}>{resume.fileName || 'Resume.pdf'}</span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                                    <FiClock size={14} /> {new Date(resume.uploadDate || resume.createdAt).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.25rem 1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span style={{
                                                        fontSize: '0.8rem', fontWeight: 700, padding: '0.25rem 0.625rem', borderRadius: '999px',
                                                        background: resume.score >= 80 ? 'rgba(22,163,74,0.1)' : resume.score >= 60 ? 'rgba(217,119,6,0.1)' : 'rgba(220,38,38,0.1)',
                                                        color: resume.score >= 80 ? '#16A34A' : resume.score >= 60 ? '#D97706' : '#DC2626'
                                                    }}>{resume.score} / 100</span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                    <button title="View Report" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', padding: '0.35rem' }}><FiEye size={17} /></button>
                                                    <button title="Download" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-muted)', padding: '0.35rem' }}><FiDownload size={17} /></button>
                                                    <button title="Delete" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#DC2626', padding: '0.35rem' }}><FiTrash2 size={17} /></button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                    {resumes.length === 0 && (
                                        <tr>
                                            <td colSpan={4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-muted)', fontSize: '0.9rem' }}>
                                                No resumes uploaded yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </main>
            </div>
            <style>{`@media (min-width: 768px) { .desktop-sidebar { display: flex !important; } } .desktop-sidebar > * { display: flex; }`}</style>
        </div>
    );
}
