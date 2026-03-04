import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiFolder, FiFolderPlus, FiSearch, FiFilter, FiUsers, FiClock,
    FiChevronRight, FiX, FiFileText, FiUpload, FiCheckCircle,
    FiList, FiPlus, FiTrash2, FiMapPin, FiDollarSign
} from 'react-icons/fi';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Loader from '../../components/Loader';

const STATUS_COLORS = {
    active: 'bg-green-500/10 text-green-400',
    paused: 'bg-yellow-500/10 text-yellow-400',
    closed: 'bg-slate-500/10 text-slate-400',
};

const EXPERIENCE_LABELS = { entry: 'Entry Level', mid: 'Mid Level', senior: 'Senior', lead: 'Lead / Principal' };

const WIZARD_STEPS = [
    { label: 'Project Details', icon: FiFileText },
    { label: 'Job Description', icon: FiList },
    { label: 'Required Skills', icon: FiCheckCircle },
    { label: 'Upload Resumes', icon: FiUpload },
];

export default function RecruiterProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showWizard, setShowWizard] = useState(false);
    const [wizardStep, setWizardStep] = useState(0);
    const [creating, setCreating] = useState(false);

    // Wizard form state
    const [form, setForm] = useState({
        jobTitle: '', experienceLevel: 'mid', location: '', salaryMin: '', salaryMax: '',
        description: '', jobDescription: '',
        requiredSkills: [], skillInput: '',
    });
    const [createdProjectId, setCreatedProjectId] = useState(null);
    const [uploadFiles, setUploadFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadResults, setUploadResults] = useState([]);

    useEffect(() => { loadProjects(); }, [search, statusFilter]);

    const loadProjects = async () => {
        try {
            const params = {};
            if (search) params.search = search;
            if (statusFilter) params.status = statusFilter;
            const { data } = await api.get('/recruiter/projects', { params });
            setProjects(data.projects || []);
        } catch {
            setProjects([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteProject = async (e, projectId, projectTitle) => {
        e.preventDefault();
        e.stopPropagation();
        if (!window.confirm(`Delete "${projectTitle}" and all its candidate data? This cannot be undone.`)) return;
        try {
            await api.delete(`/recruiter/project/${projectId}`);
            setProjects((prev) => prev.filter((p) => p._id !== projectId));
        } catch {
            alert('Failed to delete project');
        }
    };

    const handleCreateProject = async () => {
        if (!form.jobTitle.trim()) return;
        setCreating(true);
        try {
            const { data } = await api.post('/recruiter/project', {
                jobTitle: form.jobTitle,
                description: form.description,
                jobDescription: form.jobDescription,
                requiredSkills: form.requiredSkills,
                experienceLevel: form.experienceLevel,
                location: form.location,
                salaryRange: { min: Number(form.salaryMin) || 0, max: Number(form.salaryMax) || 0, currency: 'USD' },
            });
            setCreatedProjectId(data.project._id);
            setWizardStep(3); // Go to upload step
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to create project');
        } finally {
            setCreating(false);
        }
    };

    const handleBulkUpload = async () => {
        if (!uploadFiles.length || !createdProjectId) return;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('projectId', createdProjectId);
            for (const file of uploadFiles) {
                formData.append('resumes', file);
            }
            const { data } = await api.post('/recruiter/upload-bulk', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setUploadResults(data.results || []);
        } catch (err) {
            alert(err.response?.data?.error || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const addSkill = () => {
        const s = form.skillInput.trim();
        if (s && !form.requiredSkills.includes(s)) {
            setForm({ ...form, requiredSkills: [...form.requiredSkills, s], skillInput: '' });
        }
    };

    const removeSkill = (skill) => {
        setForm({ ...form, requiredSkills: form.requiredSkills.filter((s) => s !== skill) });
    };

    const resetWizard = () => {
        setShowWizard(false);
        setWizardStep(0);
        setForm({ jobTitle: '', experienceLevel: 'mid', location: '', salaryMin: '', salaryMax: '', description: '', jobDescription: '', requiredSkills: [], skillInput: '' });
        setCreatedProjectId(null);
        setUploadFiles([]);
        setUploadResults([]);
        loadProjects();
    };

    const canAdvance = () => {
        if (wizardStep === 0) return form.jobTitle.trim().length > 0;
        if (wizardStep === 1) return true;
        if (wizardStep === 2) return true;
        return true;
    };

    const inputCls = "w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors placeholder:text-slate-500";
    const labelCls = "block text-sm font-semibold text-slate-300 mb-1.5";

    if (loading) return <Loader fullScreen />;

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto">

                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Hiring Projects</h1>
                                <p className="text-sm text-slate-400 mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''} total</p>
                            </div>
                            <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
                                <FiFolderPlus size={16} /> New Project
                            </button>
                        </div>

                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-6">
                            <div className="relative flex-1 max-w-md">
                                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input
                                    type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search projects…"
                                    className={`${inputCls} pl-10`}
                                />
                            </div>
                            <div className="flex gap-2">
                                {['', 'active', 'paused', 'closed'].map((s) => (
                                    <button key={s} onClick={() => setStatusFilter(s)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${statusFilter === s ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-700 text-slate-400 hover:bg-slate-800'}`}>
                                        {s || 'All'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Project Cards */}
                        {projects.length === 0 ? (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700/50">
                                <FiFolder className="mx-auto text-slate-600 mb-3" size={40} />
                                <p className="text-slate-400 text-lg font-medium mb-2">No projects yet</p>
                                <p className="text-slate-500 text-sm mb-6">Create your first hiring project to start screening candidates</p>
                                <button onClick={() => setShowWizard(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
                                    Create Project
                                </button>
                            </motion.div>
                        ) : (
                            <div className="grid gap-4">
                                {projects.map((p, i) => (
                                    <motion.div key={p._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                        <Link to={`/recruiter/project/${p._id}`} className="block bg-slate-800 rounded-xl p-5 border border-slate-700/50 hover:border-slate-600 transition-all group">
                                            <div className="flex flex-col sm:flex-row justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{p.jobTitle}</h3>
                                                        <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${STATUS_COLORS[p.status]}`}>{p.status}</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                                                        <span className="flex items-center gap-1.5"><FiUsers size={14} /> {p.candidateCount} candidates</span>
                                                        {p.avgScore > 0 && <span className="flex items-center gap-1.5">Avg: <strong className="text-white">{p.avgScore}</strong></span>}
                                                        {p.experienceLevel && <span>{EXPERIENCE_LABELS[p.experienceLevel]}</span>}
                                                        {p.location && <span className="flex items-center gap-1"><FiMapPin size={12} /> {p.location}</span>}
                                                        <span className="flex items-center gap-1"><FiClock size={12} /> {new Date(p.createdAt).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button onClick={(e) => handleDeleteProject(e, p._id, p.jobTitle)} className="text-slate-500 hover:text-red-400 transition-colors p-1" title="Delete project"><FiTrash2 size={16} /></button>
                                                    <FiChevronRight size={20} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                                                </div>
                                            </div>
                                            {/* Stage pills */}
                                            {p.stages && Object.keys(p.stages).length > 0 && (
                                                <div className="flex gap-2 mt-3 flex-wrap">
                                                    {Object.entries(p.stages).map(([stage, count]) => (
                                                        <span key={stage} className="text-xs bg-slate-700/50 text-slate-300 px-2.5 py-1 rounded-full">{stage}: {count}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Wizard Modal */}
            <AnimatePresence>
                {showWizard && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">

                            {/* Wizard Header */}
                            <div className="flex items-center justify-between p-6 border-b border-slate-700">
                                <h2 className="text-xl font-bold text-white">Create Hiring Project</h2>
                                <button onClick={resetWizard} className="text-slate-400 hover:text-white transition-colors"><FiX size={20} /></button>
                            </div>

                            {/* Steps indicator */}
                            <div className="flex px-6 pt-5 pb-2 gap-1">
                                {WIZARD_STEPS.map((step, i) => (
                                    <div key={i} className="flex-1">
                                        <div className={`h-1 rounded-full transition-colors ${i <= wizardStep ? 'bg-blue-500' : 'bg-slate-700'}`} />
                                        <p className={`text-[11px] mt-1.5 font-medium ${i <= wizardStep ? 'text-blue-400' : 'text-slate-500'}`}>{step.label}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Wizard Content */}
                            <div className="p-6">
                                {wizardStep === 0 && (
                                    <div className="space-y-4">
                                        <div>
                                            <label className={labelCls}>Job Title *</label>
                                            <input type="text" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className={inputCls} placeholder="e.g. Senior Frontend Developer" />
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className={labelCls}>Experience Level</label>
                                                <select value={form.experienceLevel} onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })} className={inputCls}>
                                                    <option value="entry">Entry Level</option>
                                                    <option value="mid">Mid Level</option>
                                                    <option value="senior">Senior</option>
                                                    <option value="lead">Lead / Principal</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className={labelCls}>Location</label>
                                                <input type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputCls} placeholder="e.g. Remote, NYC" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className={labelCls}>Short Description</label>
                                            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${inputCls} min-h-[80px] resize-y`} placeholder="Brief summary of the role…" />
                                        </div>
                                    </div>
                                )}

                                {wizardStep === 1 && (
                                    <div className="space-y-4">
                                        <div>
                                            <label className={labelCls}>Full Job Description</label>
                                            <p className="text-xs text-slate-500 mb-2">This is used by AI to match and rank candidates against. Be as detailed as possible.</p>
                                            <textarea value={form.jobDescription} onChange={(e) => setForm({ ...form, jobDescription: e.target.value })} className={`${inputCls} min-h-[200px] resize-y`} placeholder="Paste your full job description here…" />
                                        </div>
                                    </div>
                                )}

                                {wizardStep === 2 && (
                                    <div className="space-y-4">
                                        <div>
                                            <label className={labelCls}>Required Skills</label>
                                            <div className="flex gap-2">
                                                <input type="text" value={form.skillInput} onChange={(e) => setForm({ ...form, skillInput: e.target.value })}
                                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                                    className={`flex-1 ${inputCls}`} placeholder="Type a skill and press Enter" />
                                                <button onClick={addSkill} className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg transition-colors"><FiPlus /></button>
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {form.requiredSkills.map((s) => (
                                                <span key={s} className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-full text-sm font-medium">
                                                    {s} <button onClick={() => removeSkill(s)} className="hover:text-red-400 transition-colors"><FiX size={14} /></button>
                                                </span>
                                            ))}
                                            {form.requiredSkills.length === 0 && <p className="text-sm text-slate-500">No skills added yet. You can skip this step.</p>}
                                        </div>
                                    </div>
                                )}

                                {wizardStep === 3 && (
                                    <div className="space-y-4">
                                        {!createdProjectId ? (
                                            <div className="text-center py-8">
                                                <div className="animate-spin mx-auto w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mb-3" />
                                                <p className="text-slate-400">Creating project…</p>
                                            </div>
                                        ) : uploadResults.length > 0 ? (
                                            <div>
                                                <h3 className="text-base font-bold text-white mb-3">Upload Results</h3>
                                                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                                                    {uploadResults.map((r, i) => (
                                                        <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${r.status === 'success' ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                                                            <span className="text-sm text-slate-200 truncate">{r.fileName}</span>
                                                            {r.status === 'success' ? (
                                                                <span className="text-green-400 text-sm font-semibold ml-3">Score: {r.score}</span>
                                                            ) : (
                                                                <span className="text-red-400 text-xs ml-3">{r.error}</span>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <label className={labelCls}>Upload Resumes (PDF, DOCX)</label>
                                                <p className="text-xs text-slate-500 mb-3">Upload up to 50 resumes. They will be analyzed against the job description.</p>
                                                <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
                                                    onClick={() => document.getElementById('resumeUpload').click()}>
                                                    <FiUpload className="mx-auto text-slate-500 mb-2" size={28} />
                                                    <p className="text-sm text-slate-300 font-medium">{uploadFiles.length > 0 ? `${uploadFiles.length} file(s) selected` : 'Click to select files'}</p>
                                                    <p className="text-xs text-slate-500 mt-1">or drag and drop</p>
                                                    <input id="resumeUpload" type="file" multiple accept=".pdf,.docx,.txt" className="hidden"
                                                        onChange={(e) => setUploadFiles(Array.from(e.target.files))} />
                                                </div>
                                                {uploadFiles.length > 0 && (
                                                    <div className="mt-3 space-y-1 max-h-[150px] overflow-y-auto">
                                                        {uploadFiles.map((f, i) => (
                                                            <div key={i} className="text-xs text-slate-400 flex items-center gap-2">
                                                                <FiFileText size={12} /> {f.name}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Wizard Footer */}
                            <div className="flex items-center justify-between p-6 border-t border-slate-700">
                                <button
                                    onClick={() => wizardStep > 0 ? setWizardStep(wizardStep - 1) : resetWizard()}
                                    className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    {wizardStep === 0 ? 'Cancel' : 'Back'}
                                </button>
                                <div className="flex gap-3">
                                    {wizardStep === 3 && createdProjectId && uploadResults.length === 0 && uploadFiles.length > 0 && (
                                        <button onClick={handleBulkUpload} disabled={uploading}
                                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50">
                                            <FiUpload size={14} /> {uploading ? 'Uploading...' : 'Upload & Analyze'}
                                        </button>
                                    )}
                                    {wizardStep < 2 && (
                                        <button onClick={() => setWizardStep(wizardStep + 1)} disabled={!canAdvance()}
                                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50">
                                            Next <FiChevronRight size={14} />
                                        </button>
                                    )}
                                    {wizardStep === 2 && (
                                        <button onClick={handleCreateProject} disabled={creating || !form.jobTitle.trim()}
                                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50">
                                            {creating ? 'Creating...' : 'Create Project'} <FiChevronRight size={14} />
                                        </button>
                                    )}
                                    {wizardStep === 3 && createdProjectId && (uploadResults.length > 0 || uploadFiles.length === 0) && (
                                        <Link to={`/recruiter/project/${createdProjectId}`}
                                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
                                            View Project <FiChevronRight size={14} />
                                        </Link>
                                    )}
                                    {wizardStep === 3 && createdProjectId && uploadResults.length === 0 && uploadFiles.length === 0 && (
                                        <button onClick={resetWizard}
                                            className="px-4 py-2 text-sm font-medium border border-slate-600 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
                                            Skip Upload
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
