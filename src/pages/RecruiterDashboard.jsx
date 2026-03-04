import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
} from 'recharts';
import { FiUsers, FiFolder, FiFolderPlus, FiSearch, FiFilter, FiTrendingUp, FiStar, FiChevronRight } from 'react-icons/fi';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const STAGE_COLORS = {
    Applied: '#3B82F6', Shortlisted: '#8B5CF6',
    Interview: '#F59E0B', Hired: '#22C55E', Rejected: '#EF4444',
};

const STATUS_COLORS = {
    active: 'bg-green-500/10 text-green-400',
    paused: 'bg-yellow-500/10 text-yellow-400',
    closed: 'bg-slate-500/10 text-slate-400',
};

export default function RecruiterDashboard() {
    const [projects, setProjects] = useState([]);
    const [stats, setStats] = useState(null);
    const [recommended, setRecommended] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        api.get('/recruiter/dashboard')
            .then(({ data }) => {
                setProjects(data.projects || []);
                setStats(data.stats || { totalProjects: 0, activeProjects: 0, totalCandidates: 0, stageBreakdown: {} });
                setRecommended(data.recommended || []);
            })
            .catch(() => {
                setProjects([]);
                setStats({ totalProjects: 0, activeProjects: 0, totalCandidates: 0, stageBreakdown: {} });
                setRecommended([]);
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loader fullScreen />;

    const stageData = Object.entries(stats?.stageBreakdown || {}).filter(([, v]) => v > 0).map(([name, value]) => ({ name, value }));

    // Build score distribution from actual candidate data
    const scoreDistribution = { '90-100': 0, '80-89': 0, '70-79': 0, '60-69': 0, '<60': 0 };
    projects.forEach((p) => {
        (p.candidates || []).forEach((c) => {
            if (c.score >= 90) scoreDistribution['90-100']++;
            else if (c.score >= 80) scoreDistribution['80-89']++;
            else if (c.score >= 70) scoreDistribution['70-79']++;
            else if (c.score >= 60) scoreDistribution['60-69']++;
            else scoreDistribution['<60']++;
        });
    });
    const barData = Object.entries(scoreDistribution).map(([range, count]) => ({ range, count }));
    const hasBarData = barData.some((d) => d.count > 0);

    const filteredProjects = projects.filter((p) =>
        p.jobTitle.toLowerCase().includes(search.toLowerCase())
    );

    const tooltipStyle = { background: '#1E293B', border: '1px solid #334155', borderRadius: '0.5rem', fontSize: '0.8rem', color: '#E2E8F0' };
    const cardCls = "bg-slate-800 rounded-xl border border-slate-700/50";
    const fadeItem = (i) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: i * 0.08 } });

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto">

                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                            <motion.div {...fadeItem(0)}>
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">Recruiter Workspace</h1>
                                <p className="text-sm text-slate-400">Monitor pipelines and candidate activity in real-time</p>
                            </motion.div>
                            <motion.div {...fadeItem(1)}>
                                <Link to="/recruiter/projects" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-sm">
                                    <FiFolderPlus size={15} /> New Project
                                </Link>
                            </motion.div>
                        </div>

                        {/* KPIs */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            {[
                                { label: 'Total Candidates', value: stats?.totalCandidates || 0, icon: FiUsers, color: '#3B82F6' },
                                { label: 'Active Projects', value: stats?.activeProjects || 0, icon: FiFolder, color: '#22C55E' },
                                { label: 'Shortlisted', value: stats?.stageBreakdown?.Shortlisted || 0, icon: FiFilter, color: '#F59E0B' },
                                { label: 'Total Hired', value: stats?.stageBreakdown?.Hired || 0, icon: FiTrendingUp, color: '#22C55E' },
                            ].map((kpi, i) => (
                                <motion.div key={i} {...fadeItem(i + 2)} className={`${cardCls} p-5`}>
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: `${kpi.color}18`, color: kpi.color }}>
                                        <kpi.icon size={18} />
                                    </div>
                                    <p className="text-2xl font-black text-white">{kpi.value}</p>
                                    <p className="text-xs text-slate-400 font-medium mt-1">{kpi.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Charts */}
                        {(stageData.length > 0 || hasBarData) && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                {stageData.length > 0 && (
                                    <motion.div {...fadeItem(6)} className={`${cardCls} p-6`}>
                                        <p className="font-bold text-white mb-4">Hiring Pipeline</p>
                                        <ResponsiveContainer width="100%" height={220}>
                                            <PieChart>
                                                <Pie data={stageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                                    {stageData.map((entry) => <Cell key={entry.name} fill={STAGE_COLORS[entry.name] || '#64748B'} />)}
                                                </Pie>
                                                <Tooltip contentStyle={tooltipStyle} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                )}

                                {hasBarData && (
                                    <motion.div {...fadeItem(7)} className={`${cardCls} p-6`}>
                                        <p className="font-bold text-white mb-4">Score Distribution</p>
                                        <ResponsiveContainer width="100%" height={220}>
                                            <BarChart data={barData} barCategoryGap="30%">
                                                <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                                                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#1E293B' }} />
                                                <Bar dataKey="count" name="Candidates" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Recommended Candidates */}
                        {recommended.length > 0 && (
                            <motion.div {...fadeItem(8)} className={`${cardCls} p-6 mb-8`}>
                                <div className="flex items-center gap-2 mb-4">
                                    <FiStar className="text-yellow-400" size={18} />
                                    <p className="font-bold text-white">Recommended Candidates</p>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-slate-400 text-left text-xs">
                                                <th className="pb-3 font-semibold">Name</th>
                                                <th className="pb-3 font-semibold">Project</th>
                                                <th className="pb-3 font-semibold text-center">ATS Score</th>
                                                <th className="pb-3 font-semibold text-center">Rank Score</th>
                                                <th className="pb-3 font-semibold text-center">Stage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recommended.slice(0, 5).map((c, i) => (
                                                <tr key={i} className="border-t border-slate-700/50">
                                                    <td className="py-3 text-white font-medium">{c.name || 'Unknown'}</td>
                                                    <td className="py-3 text-slate-300 text-xs">{c.projectTitle}</td>
                                                    <td className="py-3 text-center"><span className={`font-bold ${c.score >= 80 ? 'text-green-400' : c.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{c.score}</span></td>
                                                    <td className="py-3 text-center text-slate-300">{c.rankingScore}</td>
                                                    <td className="py-3 text-center"><span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded" style={{ background: `${STAGE_COLORS[c.stage]}18`, color: STAGE_COLORS[c.stage] }}>{c.stage}</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}

                        {/* Projects Table */}
                        <motion.div {...fadeItem(9)} className={`${cardCls} overflow-hidden`}>
                            <div className="p-5 border-b border-slate-700 flex flex-wrap gap-3 justify-between items-center">
                                <p className="font-bold text-white">Your Projects</p>
                                <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2">
                                    <FiSearch size={15} className="text-slate-500" />
                                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects…"
                                        className="bg-transparent border-none outline-none text-sm text-white w-[180px] placeholder:text-slate-500" />
                                </div>
                            </div>

                            {filteredProjects.length === 0 ? (
                                <div className="p-12 text-center text-slate-500">
                                    <FiFolder size={32} className="mx-auto mb-3 opacity-40" />
                                    <p className="mb-1 font-medium">No projects yet</p>
                                    <p className="text-sm">Create your first hiring project to get started</p>
                                </div>
                            ) : (
                                <div>
                                    {filteredProjects.map((p, i) => (
                                        <Link key={p._id} to={`/recruiter/project/${p._id}`}
                                            className="flex flex-wrap gap-3 items-center justify-between px-5 py-4 hover:bg-slate-700/20 transition-colors group"
                                            style={{ borderBottom: i < filteredProjects.length - 1 ? '1px solid rgba(51,65,85,0.5)' : 'none' }}>
                                            <div>
                                                <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors mb-0.5">{p.jobTitle}</p>
                                                <p className="text-xs text-slate-500">{p.candidates?.length || 0} candidates</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${STATUS_COLORS[p.status]}`}>{p.status}</span>
                                                <FiChevronRight size={14} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                    </div>
                </main>
            </div>
        </div>
    );
}
