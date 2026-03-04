import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiCheckCircle, FiAlertCircle, FiZap, FiFileText, FiLoader, FiArrowRight, FiBriefcase } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const JOB_ROLES = [
    'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Data Scientist', 'Machine Learning Engineer', 'DevOps Engineer', 'Cloud Engineer',
    'Product Manager', 'UX Designer', 'UI Designer', 'Graphic Designer',
    'Marketing Manager', 'Content Writer', 'Sales Executive', 'Business Analyst',
    'Project Manager', 'Scrum Master', 'QA Engineer', 'Cybersecurity Analyst',
    'Data Analyst', 'Finance Analyst', 'HR Manager', 'Operations Manager', 'Other',
];

const STEPS = [
    { id: 'upload', label: 'Uploading file', icon: FiUpload },
    { id: 'parse', label: 'Parsing resume', icon: FiFileText },
    { id: 'analyze', label: 'AI analysis (Gemini)', icon: FiZap },
    { id: 'score', label: 'Generating ATS score', icon: FiCheckCircle },
];

export default function ResumeUpload() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [jobRole, setJobRole] = useState('');
    const [jobDesc, setJobDesc] = useState('');
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);
    const [currentStep, setCurrentStep] = useState(-1); // index into STEPS
    const [done, setDone] = useState(false);

    const plan = user?.subscriptionPlan || 'free';
    const used = user?.monthlyUsage ?? 0;
    const maxUses = plan === 'free' ? 3 : plan === 'pro' ? 30 : 999;
    const remaining = Math.max(0, maxUses - used);
    const canAnalyze = remaining > 0;

    /* ── Drag handlers ── */
    const handleDrag = useCallback((e) => {
        e.preventDefault(); e.stopPropagation();
        setDragActive(e.type === 'dragenter' || e.type === 'dragover');
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault(); e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files[0]) validateAndSet(e.dataTransfer.files[0]);
    }, []);

    const validateAndSet = (f) => {
        const ext = '.' + f.name.split('.').pop().toLowerCase();
        if (!['.pdf', '.docx', '.txt'].includes(ext)) return setError('Only PDF, DOCX, or TXT files are allowed.');
        if (f.size > 10 * 1024 * 1024) return setError('File must be under 10MB.');
        setError(''); setFile(f);
    };

    /* ── Animated upload simulation + real API call ── */
    const handleUpload = async () => {
        if (!file || !canAnalyze) return;
        setUploading(true); setError(''); setDone(false);

        /* Step-by-step animation */
        for (let i = 0; i < STEPS.length; i++) {
            setCurrentStep(i);
            await new Promise((r) => setTimeout(r, i === 2 ? 1800 : 900)); // Gemini step takes longer
        }

        try {
            const formData = new FormData();
            formData.append('resume', file);
            if (jobDesc) formData.append('jobDescription', jobDesc);
            if (jobRole) formData.append('jobRole', jobRole);

            const { data } = await api.post('/resume/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

            // Attempt optimization (Gemini scoring)
            try { await api.post('/resume/optimize', { resumeId: data.resume._id }); } catch (_) { }

            setDone(true);
            setTimeout(() => navigate('/dashboard'), 1800);
        } catch (err) {
            setError(err.response?.data?.error || 'Upload failed. Please try again.');
            setCurrentStep(-1);
            setUploading(false);
        }
    };

    return (
        <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ display: 'flex' }}>
                <Sidebar />
                <main style={{ flex: 1, padding: 'clamp(1rem, 4vw, 2rem)', maxWidth: 780 }}>

                    {/* Header */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-fg)', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
                            Analyze Your Resume
                        </h1>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                            Upload your resume + job details. Gemini AI will score it against real ATS logic.
                        </p>
                    </div>

                    {/* Usage banner */}
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{
                        padding: '0.875rem 1.25rem',
                        marginBottom: '1.5rem',
                        background: canAnalyze ? 'rgba(37,99,235,0.06)' : 'rgba(220,38,38,0.06)',
                        border: `1px solid ${canAnalyze ? 'rgba(37,99,235,0.18)' : 'rgba(220,38,38,0.2)'}`,
                        borderRadius: '0.75rem',
                        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                            {canAnalyze
                                ? <FiZap size={16} style={{ color: 'var(--color-primary)' }} />
                                : <FiAlertCircle size={16} style={{ color: '#DC2626' }} />
                            }
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-fg)', fontWeight: 500, margin: 0 }}>
                                {canAnalyze
                                    ? <><strong>{remaining}</strong> of <strong>{maxUses === 999 ? '∞' : maxUses}</strong> analyses remaining this month</>
                                    : "You've used all your monthly analyses."
                                }
                            </p>
                        </div>
                        {plan === 'free' && (
                            <button style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', padding: '0.35rem 0.875rem', borderRadius: '9999px', cursor: 'pointer' }}>
                                Upgrade to Pro →
                            </button>
                        )}
                    </motion.div>

                    {/* Error */}
                    {error && (
                        <div style={{ padding: '0.875rem 1rem', background: 'rgba(220,38,38,0.07)', border: '1px solid rgba(220,38,38,0.2)', borderRadius: '0.625rem', marginBottom: '1.25rem', fontSize: '0.875rem', color: '#DC2626', fontWeight: 500 }}>
                            {error}
                        </div>
                    )}

                    {/* ── Upload area + Gemini steps ── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                        {/* Drop zone */}
                        {!uploading && !done && (
                            <div
                                onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
                                onClick={() => document.getElementById('resume-file-input').click()}
                                style={{
                                    border: `2px dashed ${dragActive ? 'var(--color-primary)' : file ? '#16A34A' : 'var(--color-border)'}`,
                                    borderRadius: '1rem',
                                    padding: '3rem 2rem',
                                    textAlign: 'center',
                                    cursor: canAnalyze ? 'pointer' : 'not-allowed',
                                    background: dragActive ? 'rgba(37,99,235,0.04)' : file ? 'rgba(22,163,74,0.04)' : 'var(--color-card)',
                                    transition: 'all 0.2s ease',
                                    opacity: canAnalyze ? 1 : 0.55,
                                }}
                            >
                                <input id="resume-file-input" type="file" accept=".pdf,.docx,.txt" style={{ display: 'none' }} onChange={(e) => e.target.files[0] && validateAndSet(e.target.files[0])} />
                                {file ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(22,163,74,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                            <FiCheckCircle size={26} style={{ color: '#16A34A' }} />
                                        </div>
                                        <p style={{ fontWeight: 700, color: 'var(--color-fg)', fontSize: '1rem', marginBottom: '0.25rem' }}>{file.name}</p>
                                        <p style={{ color: 'var(--color-muted)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{(file.size / 1024).toFixed(1)} KB · Ready to analyze</p>
                                        <button onClick={(e) => { e.stopPropagation(); setFile(null); }} style={{ fontSize: '0.8rem', color: '#DC2626', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                                            Remove
                                        </button>
                                    </motion.div>
                                ) : (
                                    <div>
                                        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--color-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                            <FiUpload size={24} style={{ color: 'var(--color-muted)' }} />
                                        </div>
                                        <p style={{ fontWeight: 700, color: 'var(--color-fg)', fontSize: '1rem', marginBottom: '0.375rem' }}>
                                            {canAnalyze ? 'Drop your resume here' : 'Monthly limit reached'}
                                        </p>
                                        <p style={{ color: 'var(--color-muted)', fontSize: '0.8rem' }}>or click to browse · PDF, DOCX, TXT · max 10MB</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Upload progress steps */}
                        <AnimatePresence>
                            {uploading && (
                                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card" style={{ padding: '1.75rem' }}>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '1.5rem' }}>
                                        {done ? '✅ Analysis complete! Redirecting…' : '🤖 Gemini AI is analyzing your resume…'}
                                    </p>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        {STEPS.map((step, i) => {
                                            const status = done ? 'done' : i < currentStep ? 'done' : i === currentStep ? 'active' : 'pending';
                                            return (
                                                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                                                    <div style={{
                                                        width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        background: status === 'done' ? 'rgba(22,163,74,0.12)' : status === 'active' ? 'rgba(37,99,235,0.12)' : 'var(--color-subtle)',
                                                        border: `2px solid ${status === 'done' ? '#16A34A' : status === 'active' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                                        transition: 'all 0.3s ease',
                                                    }}>
                                                        {status === 'done'
                                                            ? <FiCheckCircle size={15} style={{ color: '#16A34A' }} />
                                                            : status === 'active'
                                                                ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}><step.icon size={15} style={{ color: 'var(--color-primary)' }} /></motion.div>
                                                                : <step.icon size={15} style={{ color: 'var(--color-muted)', opacity: 0.4 }} />
                                                        }
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <p style={{
                                                            fontSize: '0.875rem', fontWeight: 600, margin: 0,
                                                            color: status === 'done' ? '#16A34A' : status === 'active' ? 'var(--color-fg)' : 'var(--color-muted)',
                                                        }}>
                                                            {step.label}
                                                        </p>
                                                        {status === 'active' && (
                                                            <div style={{ height: 3, background: 'var(--color-border)', borderRadius: 99, marginTop: '0.375rem', overflow: 'hidden' }}>
                                                                <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }} style={{ width: '40%', height: '100%', background: 'var(--color-primary)', borderRadius: 99 }} />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Job Role selector */}
                        {!uploading && !done && (
                            <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-fg)', margin: 0 }}>🎯 Target Job Details</p>

                                {/* Role dropdown */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.4rem' }}>
                                        <FiBriefcase size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />
                                        Job Role <span style={{ color: 'var(--color-muted)', fontWeight: 400 }}>(optional)</span>
                                    </label>
                                    <select
                                        value={jobRole}
                                        onChange={(e) => setJobRole(e.target.value)}
                                        className="input-field"
                                        style={{ backgroundImage: 'none' }}
                                    >
                                        <option value="">Select a role…</option>
                                        {JOB_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>

                                {/* Job description */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-fg)', marginBottom: '0.4rem' }}>
                                        Job Description <span style={{ color: 'var(--color-muted)', fontWeight: 400 }}>(paste for best results)</span>
                                    </label>
                                    <textarea
                                        value={jobDesc}
                                        onChange={(e) => setJobDesc(e.target.value)}
                                        rows={5}
                                        placeholder="Paste the full job description here. The more detail, the more accurate the ATS score and keyword match will be…"
                                        className="input-field"
                                        style={{ resize: 'vertical', lineHeight: 1.65 }}
                                    />
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginTop: '0.375rem' }}>
                                        {jobDesc.length} characters · {jobDesc.split(/\s+/).filter(Boolean).length} words
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Submit */}
                        {!uploading && !done && (
                            <button
                                onClick={handleUpload}
                                disabled={!file || !canAnalyze}
                                className="btn-primary"
                                style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', fontSize: '1rem', opacity: (!file || !canAnalyze) ? 0.5 : 1, cursor: (!file || !canAnalyze) ? 'not-allowed' : 'pointer' }}
                            >
                                <FiZap size={17} />
                                {canAnalyze ? 'Analyze with Gemini AI' : 'Monthly limit reached — Upgrade to continue'}
                                <FiArrowRight size={15} />
                            </button>
                        )}
                    </div>

                    {/* Tips */}
                    {!uploading && !done && (
                        <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'var(--color-subtle)', border: '1px solid var(--color-border)', borderRadius: '0.75rem' }}>
                            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '0.625rem' }}>💡 Tips for best results</p>
                            <ul style={{ margin: 0, padding: '0 0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                {[
                                    'Use PDF format — highest ATS compatibility',
                                    'Paste the complete job description, not just a summary',
                                    'Include your actual skills and tools, not generic ones',
                                    'Tailor each submission to a specific role for the most accurate gap analysis',
                                ].map((t, i) => (
                                    <li key={i} style={{ fontSize: '0.8rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                </main>
            </div>
        </div>
    );
}
