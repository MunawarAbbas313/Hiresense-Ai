import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
} from 'recharts';
import { FiBarChart2, FiUsers, FiFolder, FiTrendingUp, FiStar, FiClock } from 'react-icons/fi';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Loader from '../../components/Loader';

const STAGE_COLORS = {
    Applied: '#3B82F6', Shortlisted: '#8B5CF6',
    Interview: '#F59E0B', Hired: '#22C55E', Rejected: '#EF4444',
};

const SCORE_COLORS = ['#22C55E', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'];

export default function RecruiterAnalytics() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/recruiter/analytics')
            .then(({ data }) => setData(data))
            .catch(() => {
                setData({
                    overview: { totalProjects: 0, activeProjects: 0, totalCandidates: 0, avgScore: 0 },
                    scoreDistribution: { '90-100': 0, '80-89': 0, '70-79': 0, '60-69': 0, '<60': 0 },
                    stageBreakdown: { Applied: 0, Shortlisted: 0, Interview: 0, Hired: 0, Rejected: 0 },
                    projectStats: [],
                    topSkills: [],
                    reviewed: [],
                });
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loader fullScreen />;
    if (!data) return null;

    const scoreData = Object.entries(data.scoreDistribution).map(([range, count]) => ({ range, count }));
    const stageData = Object.entries(data.stageBreakdown).filter(([, v]) => v > 0).map(([name, value]) => ({ name, value }));
    const hasScoreData = scoreData.some((d) => d.count > 0);

    const cardCls = "bg-slate-800 rounded-xl p-6 border border-slate-700/50";
    const tooltipStyle = { background: '#1E293B', border: '1px solid #334155', borderRadius: '0.5rem', fontSize: '0.8rem', color: '#E2E8F0' };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-6xl mx-auto">

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">Recruiter Analytics</h1>

                        {/* KPI Row */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            {[
                                { label: 'Total Candidates', value: data.overview.totalCandidates, icon: FiUsers, color: '#3B82F6' },
                                { label: 'Active Projects', value: data.overview.activeProjects, icon: FiFolder, color: '#22C55E' },
                                { label: 'Avg ATS Score', value: data.overview.avgScore, icon: FiStar, color: '#F59E0B' },
                                { label: 'Total Hired', value: data.stageBreakdown.Hired || 0, icon: FiTrendingUp, color: '#22C55E' },
                            ].map((kpi, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className={cardCls}>
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: `${kpi.color}18`, color: kpi.color }}>
                                        <kpi.icon size={18} />
                                    </div>
                                    <p className="text-2xl font-black text-white">{kpi.value}</p>
                                    <p className="text-xs text-slate-400 font-medium mt-1">{kpi.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Charts Row */}
                        {(hasScoreData || stageData.length > 0) && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                {hasScoreData && (
                                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className={cardCls}>
                                        <h3 className="font-bold text-white mb-4">ATS Score Distribution</h3>
                                        <ResponsiveContainer width="100%" height={240}>
                                            <BarChart data={scoreData} barCategoryGap="25%">
                                                <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                                                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#1E293B' }} />
                                                <Bar dataKey="count" name="Candidates" radius={[4, 4, 0, 0]}>
                                                    {scoreData.map((_, i) => <Cell key={i} fill={SCORE_COLORS[i]} />)}
                                                </Bar>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                )}

                                {stageData.length > 0 && (
                                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className={cardCls}>
                                        <h3 className="font-bold text-white mb-4">Hiring Pipeline</h3>
                                        <ResponsiveContainer width="100%" height={240}>
                                            <PieChart>
                                                <Pie data={stageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                                    {stageData.map((entry) => <Cell key={entry.name} fill={STAGE_COLORS[entry.name] || '#64748B'} />)}
                                                </Pie>
                                                <Tooltip contentStyle={tooltipStyle} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* No data message */}
                        {!hasScoreData && stageData.length === 0 && data.overview.totalCandidates === 0 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-800 rounded-xl border border-slate-700/50 p-12 text-center mb-8">
                                <FiBarChart2 className="mx-auto text-slate-600 mb-3" size={36} />
                                <p className="text-slate-400 font-medium mb-1">No analytics data yet</p>
                                <p className="text-sm text-slate-500">Start creating projects and uploading resumes to see analytics here.</p>
                            </motion.div>
                        )}

                        {/* Tables row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            {/* Top Skills */}
                            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className={cardCls}>
                                <h3 className="font-bold text-white mb-4">Most Requested Skills</h3>
                                {(data.topSkills && data.topSkills.length > 0) ? (
                                    <div className="space-y-3">
                                        {data.topSkills.map((s, i) => (
                                            <div key={s.skill} className="flex items-center gap-3">
                                                <span className="text-xs text-slate-500 w-5">{i + 1}</span>
                                                <span className="text-sm text-white font-medium flex-1">{s.skill}</span>
                                                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(s.count / (data.topSkills[0]?.count || 1)) * 100}%` }} />
                                                </div>
                                                <span className="text-xs text-slate-400 w-12 text-right">{s.count} proj</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-500">No skill data yet. Add required skills to your projects.</p>
                                )}
                            </motion.div>

                            {/* Project Performance */}
                            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className={cardCls}>
                                <h3 className="font-bold text-white mb-4">Project Performance</h3>
                                {(data.projectStats && data.projectStats.length > 0) ? (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="text-slate-400 text-left text-xs">
                                                    <th className="pb-3 font-semibold">Project</th>
                                                    <th className="pb-3 font-semibold text-center">Candidates</th>
                                                    <th className="pb-3 font-semibold text-center">Avg Score</th>
                                                    <th className="pb-3 font-semibold text-center">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data.projectStats.map((p) => (
                                                    <tr key={p._id} className="border-t border-slate-700/50">
                                                        <td className="py-3 text-white font-medium">{p.jobTitle}</td>
                                                        <td className="py-3 text-center text-slate-300">{p.candidateCount}</td>
                                                        <td className="py-3 text-center">
                                                            <span className={`font-bold ${p.avgScore >= 80 ? 'text-green-400' : p.avgScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{p.avgScore}</span>
                                                        </td>
                                                        <td className="py-3 text-center">
                                                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${p.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-slate-500/10 text-slate-400'}`}>{p.status}</span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-500 text-center py-4">No projects yet</p>
                                )}
                            </motion.div>
                        </div>

                        {/* Reviewed Candidates */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className={cardCls}>
                            <h3 className="font-bold text-white mb-4">Recently Reviewed Candidates</h3>
                            {(data.reviewed && data.reviewed.length > 0) ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-slate-400 text-left text-xs">
                                                <th className="pb-3 font-semibold">Name</th>
                                                <th className="pb-3 font-semibold">Project</th>
                                                <th className="pb-3 font-semibold text-center">ATS Score</th>
                                                <th className="pb-3 font-semibold text-center">Stage</th>
                                                <th className="pb-3 font-semibold text-right">Reviewed</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.reviewed.slice(0, 15).map((c, i) => (
                                                <tr key={i} className="border-t border-slate-700/50">
                                                    <td className="py-3 text-white font-medium">{c.name || 'Unknown'}</td>
                                                    <td className="py-3 text-slate-300">{c.projectTitle}</td>
                                                    <td className="py-3 text-center">
                                                        <span className={`font-bold ${c.score >= 80 ? 'text-green-400' : c.score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{c.score}</span>
                                                    </td>
                                                    <td className="py-3 text-center">
                                                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded" style={{ background: `${STAGE_COLORS[c.stage]}18`, color: STAGE_COLORS[c.stage] }}>{c.stage}</span>
                                                    </td>
                                                    <td className="py-3 text-right text-xs text-slate-500">{c.reviewedAt ? new Date(c.reviewedAt).toLocaleDateString() : '—'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <FiClock className="mx-auto text-slate-600 mb-2" size={28} />
                                    <p className="text-sm text-slate-500">No reviewed candidates yet. Start reviewing resumes to see activity here.</p>
                                </div>
                            )}
                        </motion.div>

                    </div>
                </main>
            </div>
        </div>
    );
}
