import { useState, useEffect } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Demo stats — replace with real admin API when needed
        setTimeout(() => {
            setStats({
                totalUsers: 1247,
                candidates: 980,
                recruiters: 252,
                admins: 15,
                totalResumes: 3849,
                totalProjects: 189,
                avgScore: 71,
                recentActivity: [
                    { action: 'New signup', user: 'jane@example.com', role: 'candidate', time: '2 min ago' },
                    { action: 'Resume analyzed', user: 'john@example.com', role: 'candidate', time: '5 min ago' },
                    { action: 'Project created', user: 'recruiter@corp.com', role: 'recruiter', time: '12 min ago' },
                    { action: 'New signup', user: 'alex@startup.io', role: 'recruiter', time: '18 min ago' },
                    { action: 'Resume analyzed', user: 'dev@example.com', role: 'candidate', time: '25 min ago' },
                ],
            });
            setLoading(false);
        }, 500);
    }, []);

    if (loading) return <Loader fullScreen />;

    const statCards = [
        { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'bg-primary/10 text-primary', sub: `${stats.candidates} candidates, ${stats.recruiters} recruiters` },
        { label: 'Resumes Analyzed', value: stats.totalResumes, icon: '📄', color: 'bg-success/10 text-success', sub: `Avg score: ${stats.avgScore}` },
        { label: 'Recruiter Projects', value: stats.totalProjects, icon: '📁', color: 'bg-warning/10 text-warning', sub: 'Active hiring pipelines' },
        { label: 'Platform Health', value: '99.9%', icon: '💚', color: 'bg-success/10 text-success', sub: 'Uptime last 30 days' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-6 lg:p-8">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Platform overview and management</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {statCards.map((s, i) => (
                            <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${s.color}`}>
                                        {s.icon}
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                                <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
                            </div>
                        ))}
                    </div>

                    {/* User Breakdown */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">User Breakdown</h3>
                            <div className="space-y-4">
                                {[
                                    { label: 'Candidates', value: stats.candidates, total: stats.totalUsers, color: 'bg-primary' },
                                    { label: 'Recruiters', value: stats.recruiters, total: stats.totalUsers, color: 'bg-warning' },
                                    { label: 'Admins', value: stats.admins, total: stats.totalUsers, color: 'bg-danger' },
                                ].map((item, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600">{item.label}</span>
                                            <span className="font-medium text-gray-900">{item.value}</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${item.color}`}
                                                style={{ width: `${(item.value / item.total) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
                            <div className="space-y-3">
                                {stats.recentActivity.map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${item.role === 'recruiter' ? 'bg-warning' : 'bg-primary'
                                            }`}>
                                            {item.user.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-gray-700"><span className="font-medium">{item.action}</span></p>
                                            <p className="text-xs text-gray-400 truncate">{item.user}</p>
                                        </div>
                                        <span className="text-xs text-gray-400 shrink-0">{item.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
