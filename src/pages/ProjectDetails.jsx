import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiUpload, FiSearch, FiStar, FiTrash2, FiMessageSquare, FiX, FiAlertTriangle } from 'react-icons/fi';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const STAGES = ['Applied', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];
const STAGE_COLORS = {
    Applied: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', fill: '#3B82F6' },
    Shortlisted: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', fill: '#8B5CF6' },
    Interview: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30', fill: '#F59E0B' },
    Hired: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30', fill: '#22C55E' },
    Rejected: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', fill: '#EF4444' },
};

const STATUS_COLORS = {
    active: 'bg-green-500/10 text-green-400',
    paused: 'bg-yellow-500/10 text-yellow-400',
    closed: 'bg-slate-500/10 text-slate-400',
};

export default function ProjectDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState('pipeline');
    const [uploading, setUploading] = useState(false);
    const [search, setSearch] = useState('');
    const [stageFilter, setStageFilter] = useState('');
    const [noteModal, setNoteModal] = useState(null);
    const [noteText, setNoteText] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => { loadProject(); }, [id]);

    const loadProject = async () => {
        try {
            const { data } = await api.get(`/recruiter/project/${id}`);
            setProject(data.project);
        } catch {
            setProject(null);
        } finally { setLoading(false); }
    };

    const handleStageChange = async (candidateId, newStage) => {
        try { await api.put(`/recruiter/project/${id}/candidate/${candidateId}/stage`, { stage: newStage }); } catch { }
        setProject((prev) => ({ ...prev, candidates: prev.candidates.map((c) => c._id === candidateId ? { ...c, stage: newStage, reviewedAt: new Date().toISOString() } : c) }));
    };

    const handleReject = async (candidateId) => {
        try { await api.put(`/recruiter/project/${id}/candidate/${candidateId}/reject`, { reason: 'Rejected by recruiter' }); } catch { }
        setProject((prev) => ({ ...prev, candidates: prev.candidates.map((c) => c._id === candidateId ? { ...c, stage: 'Rejected', rejectedAt: new Date().toISOString() } : c) }));
    };

    const handleStatusChange = async (newStatus) => {
        try {
            await api.put(`/recruiter/project/${id}`, { status: newStatus });
            setProject((prev) => ({ ...prev, status: newStatus }));
        } catch {
            alert('Failed to update status');
        }
    };

    const handleDeleteCandidate = async (candidateId) => {
        if (!window.confirm('Are you sure you want to remove this candidate?')) return;
        // Move to Rejected and mark as removed
        try { await api.put(`/recruiter/project/${id}/candidate/${candidateId}/reject`, { reason: 'Removed by recruiter' }); } catch { }
        setProject((prev) => ({ ...prev, candidates: prev.candidates.filter((c) => c._id !== candidateId) }));
    };

    const handleDeleteProject = async () => {
        setDeleting(true);
        try {
            await api.delete(`/recruiter/project/${id}`);
            navigate('/recruiter/projects');
        } catch {
            alert('Failed to delete project');
            setDeleting(false);
            setDeleteConfirm(false);
        }
    };

    const handleAddNote = async () => {
        if (!noteText.trim() || !noteModal) return;
        try { await api.post(`/recruiter/project/${id}/candidate/${noteModal}/note`, { text: noteText }); } catch { }
        setProject((prev) => ({
            ...prev, candidates: prev.candidates.map((c) => c._id === noteModal ? { ...c, notes: [...(c.notes || []), { text: noteText, createdAt: new Date().toISOString() }] } : c),
        }));
        setNoteText(''); setNoteModal(null);
    };

    const handleBulkUpload = async (e) => {
        const files = e.target.files;
        if (!files?.length) return;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('projectId', id);
            for (const file of files) formData.append('resumes', file);
            await api.post('/recruiter/upload-bulk', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            loadProject();
        } catch { } finally { setUploading(false); }
    };

    if (loading) return <Loader fullScreen />;
    if (!project) return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <FiAlertTriangle className="mx-auto text-slate-600 mb-3" size={40} />
                        <p className="text-lg text-slate-400 font-medium mb-2">Project not found</p>
                        <Link to="/recruiter/projects" className="text-blue-400 hover:text-blue-300 text-sm">← Back to Projects</Link>
                    </div>
                </main>
            </div>
        </div>
    );

    const candidates = (project.candidates || [])
        .filter((c) => (!stageFilter || c.stage === stageFilter) && (!search || c.name?.toLowerCase().includes(search.toLowerCase())))
        .sort((a, b) => b.rankingScore - a.rankingScore);

    const stageCounts = {};
    (project.candidates || []).forEach((c) => { stageCounts[c.stage] = (stageCounts[c.stage] || 0) + 1; });

    const recommendedCandidates = (project.candidates || []).filter((c) => c.recommended && c.stage !== 'Rejected').sort((a, b) => b.rankingScore - a.rankingScore);

    const inputCls = "bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors placeholder:text-slate-500";

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto">

                        {/* Breadcrumb */}
                        <Link to="/recruiter/projects" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition-colors mb-4">
                            <FiChevronLeft size={14} /> Back to Projects
                        </Link>

                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{project.jobTitle}</h1>
                                    <select
                                        value={project.status}
                                        onChange={(e) => handleStatusChange(e.target.value)}
                                        className={`text-[10px] font-bold uppercase px-2 py-1 rounded appearance-none cursor-pointer outline-none border-none ${STATUS_COLORS[project.status]} hover:opacity-80 transition-opacity`}
                                    >
                                        <option className="bg-slate-800 text-white" value="active">ACTIVE</option>
                                        <option className="bg-slate-800 text-white" value="paused">PAUSED</option>
                                        <option className="bg-slate-800 text-white" value="closed">CLOSED</option>
                                    </select>
                                </div>
                                <p className="text-sm text-slate-400">
                                    {project.candidates?.length || 0} candidates
                                    {project.requiredSkills?.length > 0 && <> • Skills: {project.requiredSkills.join(', ')}</>}
                                </p>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                                <label className="flex items-center gap-2 bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 font-semibold rounded-lg px-4 py-2.5 text-sm cursor-pointer transition-colors">
                                    {uploading ? 'Uploading...' : <><FiUpload size={14} /> Upload Resumes</>}
                                    <input type="file" multiple accept=".pdf,.docx,.txt" onChange={handleBulkUpload} className="hidden" />
                                </label>
                                <button onClick={() => setDeleteConfirm(true)} className="flex items-center gap-2 bg-red-600/10 text-red-400 hover:bg-red-600/20 font-semibold rounded-lg px-4 py-2.5 text-sm transition-colors">
                                    <FiTrash2 size={14} /> Delete Project
                                </button>
                                <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                                    {['pipeline', 'table'].map((v) => (
                                        <button key={v} onClick={() => setView(v)}
                                            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors capitalize ${view === v ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 bg-transparent'}`}>
                                            {v}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Stage Tabs */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            <button onClick={() => setStageFilter('')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${!stageFilter ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'}`}>
                                All ({project.candidates?.length || 0})
                            </button>
                            {STAGES.map((s) => (
                                <button key={s} onClick={() => setStageFilter(stageFilter === s ? '' : s)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${stageFilter === s ? `${STAGE_COLORS[s].bg} ${STAGE_COLORS[s].text}` : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'}`}>
                                    {s} ({stageCounts[s] || 0})
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative mb-6 max-w-md">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search candidates…" className={`${inputCls} w-full pl-10`} />
                        </div>

                        {/* Recommended */}
                        {recommendedCandidates.length > 0 && !stageFilter && (
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800 rounded-xl border border-yellow-500/20 p-5 mb-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <FiStar className="text-yellow-400" size={16} />
                                    <p className="font-bold text-white text-sm">AI Recommended Candidates</p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {recommendedCandidates.slice(0, 5).map((c) => (
                                        <div key={c._id} className="bg-slate-900/50 border border-slate-700/30 rounded-lg px-4 py-3 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-400 text-xs font-bold">{c.name?.[0]}</div>
                                            <div>
                                                <p className="text-sm font-semibold text-white">{c.name}</p>
                                                <p className="text-xs text-slate-400">Score: <span className="text-green-400 font-bold">{c.score}</span> • Rank: {c.rankingScore}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* No candidates message */}
                        {(project.candidates || []).length === 0 && (
                            <div className="bg-slate-800 rounded-xl border border-slate-700/50 p-12 text-center">
                                <FiUpload className="mx-auto text-slate-600 mb-3" size={36} />
                                <p className="text-slate-400 font-medium mb-1">No candidates yet</p>
                                <p className="text-sm text-slate-500 mb-4">Upload resumes to start screening and ranking candidates.</p>
                                <label className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium cursor-pointer transition-colors text-sm">
                                    <FiUpload size={14} /> Upload Resumes
                                    <input type="file" multiple accept=".pdf,.docx,.txt" onChange={handleBulkUpload} className="hidden" />
                                </label>
                            </div>
                        )}

                        {/* Pipeline View */}
                        {(project.candidates || []).length > 0 && view === 'pipeline' && (
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                {STAGES.map((stage) => {
                                    const sc = STAGE_COLORS[stage];
                                    const stageCandidates = (project.candidates || []).filter((c) => c.stage === stage && (!search || c.name?.toLowerCase().includes(search.toLowerCase())));
                                    return (
                                        <div key={stage} className={`bg-slate-800/50 rounded-xl border ${sc.border} min-h-[200px]`}>
                                            <div className={`px-4 py-3 border-b ${sc.border} flex items-center justify-between`}>
                                                <span className={`text-xs font-bold uppercase ${sc.text}`}>{stage}</span>
                                                <span className="text-xs text-slate-500 font-medium">{stageCandidates.length}</span>
                                            </div>
                                            <div className="p-2 space-y-2">
                                                {stageCandidates.map((c) => (
                                                    <motion.div key={c._id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                                        className="bg-slate-900 rounded-lg p-3 border border-slate-700/30 hover:border-slate-600 transition-colors">
                                                        <div className="flex items-center justify-between mb-1">
                                                            <p className="text-sm font-semibold text-white truncate">{c.name}</p>
                                                            {c.recommended && <FiStar className="text-yellow-400 shrink-0" size={12} />}
                                                        </div>
                                                        <p className="text-xs text-slate-500 mb-2">{c.email}</p>
                                                        <div className="flex items-center justify-between">
                                                            <span className={`text-xs font-bold ${c.score >= 80 ? 'text-green-400' : c.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{c.score} pts</span>
                                                            <div className="flex gap-1">
                                                                <button onClick={() => { setNoteModal(c._id); setNoteText(''); }} className="text-slate-500 hover:text-blue-400 transition-colors p-1" title="Add note"><FiMessageSquare size={12} /></button>
                                                                <button onClick={() => handleDeleteCandidate(c._id)} className="text-slate-500 hover:text-red-400 transition-colors p-1" title="Remove candidate"><FiTrash2 size={12} /></button>
                                                            </div>
                                                        </div>
                                                        {c.stage !== 'Hired' && c.stage !== 'Rejected' && (
                                                            <select value={c.stage} onChange={(e) => handleStageChange(c._id, e.target.value)}
                                                                className="mt-2 w-full bg-slate-800 border border-slate-700 text-slate-300 rounded text-[10px] px-2 py-1 focus:outline-none cursor-pointer">
                                                                {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                                                            </select>
                                                        )}
                                                    </motion.div>
                                                ))}
                                                {stageCandidates.length === 0 && <p className="text-xs text-slate-600 text-center py-4">Empty</p>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Table View */}
                        {(project.candidates || []).length > 0 && view === 'table' && (
                            <div className="bg-slate-800 rounded-xl border border-slate-700/50 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-slate-400 text-left text-xs border-b border-slate-700">
                                                <th className="px-5 py-3 font-semibold">Candidate</th>
                                                <th className="px-5 py-3 font-semibold">Email</th>
                                                <th className="px-5 py-3 font-semibold text-center">ATS Score</th>
                                                <th className="px-5 py-3 font-semibold text-center">Rank</th>
                                                <th className="px-5 py-3 font-semibold text-center">Stage</th>
                                                <th className="px-5 py-3 font-semibold text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {candidates.map((c) => (
                                                <tr key={c._id} className="border-t border-slate-700/30 hover:bg-slate-700/10 transition-colors">
                                                    <td className="px-5 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-white font-medium">{c.name}</span>
                                                            {c.recommended && <FiStar className="text-yellow-400" size={12} />}
                                                        </div>
                                                    </td>
                                                    <td className="px-5 py-3 text-slate-400 text-xs">{c.email}</td>
                                                    <td className="px-5 py-3 text-center">
                                                        <span className={`font-bold ${c.score >= 80 ? 'text-green-400' : c.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{c.score}</span>
                                                    </td>
                                                    <td className="px-5 py-3 text-center text-slate-300">{c.rankingScore}</td>
                                                    <td className="px-5 py-3 text-center">
                                                        <select value={c.stage} onChange={(e) => handleStageChange(c._id, e.target.value)}
                                                            className="bg-slate-900 border border-slate-700 text-slate-300 rounded text-xs px-2 py-1 focus:outline-none cursor-pointer">
                                                            {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                                                        </select>
                                                    </td>
                                                    <td className="px-5 py-3 text-center">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <button onClick={() => { setNoteModal(c._id); setNoteText(''); }} className="text-slate-500 hover:text-blue-400 transition-colors" title="Add note"><FiMessageSquare size={14} /></button>
                                                            <button onClick={() => handleDeleteCandidate(c._id)} className="text-slate-500 hover:text-red-400 transition-colors" title="Remove candidate"><FiTrash2 size={14} /></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {candidates.length === 0 && (
                                                <tr><td colSpan={6} className="py-8 text-center text-slate-500">No candidates found</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Note Modal */}
            <AnimatePresence>
                {noteModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-md p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-white">Add Note</h3>
                                <button onClick={() => setNoteModal(null)} className="text-slate-400 hover:text-white transition-colors"><FiX size={18} /></button>
                            </div>
                            <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Write your note here…"
                                className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-500 resize-y mb-4" />
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setNoteModal(null)} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
                                <button onClick={handleAddNote} disabled={!noteText.trim()} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50">Save Note</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Project Confirmation Modal */}
            <AnimatePresence>
                {deleteConfirm && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-sm p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center">
                                    <FiAlertTriangle className="text-red-400" size={20} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white">Delete Project</h3>
                                    <p className="text-xs text-slate-400">This action cannot be undone</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-300 mb-6">Are you sure you want to delete <strong>"{project.jobTitle}"</strong> and all its candidate data?</p>
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setDeleteConfirm(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
                                <button onClick={handleDeleteProject} disabled={deleting}
                                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50">
                                    <FiTrash2 size={14} /> {deleting ? 'Deleting...' : 'Delete Project'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
