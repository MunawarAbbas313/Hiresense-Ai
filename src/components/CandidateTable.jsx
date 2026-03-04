import { useState } from 'react';

const CandidateTable = ({ candidates = [], onStageChange, onViewCandidate }) => {
    const [sortBy, setSortBy] = useState('rankingScore');
    const [sortDir, setSortDir] = useState('desc');
    const [filterSkill, setFilterSkill] = useState('');

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortDir('desc');
        }
    };

    const getStageColor = (stage) => {
        const colors = {
            Applied: 'bg-gray-100 text-gray-600',
            Shortlisted: 'bg-primary/10 text-primary',
            Interview: 'bg-warning/10 text-warning',
            Hired: 'bg-success/10 text-success',
        };
        return colors[stage] || colors.Applied;
    };

    const sorted = [...candidates]
        .filter((c) => {
            if (!filterSkill) return true;
            return c.name?.toLowerCase().includes(filterSkill.toLowerCase());
        })
        .sort((a, b) => {
            const aVal = a[sortBy] || 0;
            const bVal = b[sortBy] || 0;
            return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
        });

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Filter Bar */}
            <div className="p-4 border-b border-gray-100">
                <input
                    type="text"
                    placeholder="Search candidates..."
                    value={filterSkill}
                    onChange={(e) => setFilterSkill(e.target.value)}
                    className="w-full sm:w-72 px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50">
                            {[
                                { key: 'name', label: 'Candidate' },
                                { key: 'score', label: 'AI Score' },
                                { key: 'rankingScore', label: 'Rank Score' },
                                { key: 'stage', label: 'Stage' },
                                { key: 'actions', label: '' },
                            ].map(({ key, label }) => (
                                <th
                                    key={key}
                                    onClick={() => key !== 'actions' && handleSort(key)}
                                    className={`px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider ${key !== 'actions' ? 'cursor-pointer hover:text-gray-700' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-1">
                                        {label}
                                        {sortBy === key && (
                                            <span className="text-primary">{sortDir === 'asc' ? '↑' : '↓'}</span>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {sorted.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-400">
                                    No candidates found
                                </td>
                            </tr>
                        ) : (
                            sorted.map((candidate, index) => (
                                <tr key={candidate._id || index} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{candidate.name || 'Unknown'}</p>
                                            <p className="text-xs text-gray-400">{candidate.email || ''}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-sm font-semibold ${candidate.score >= 80 ? 'text-success' :
                                                candidate.score >= 60 ? 'text-warning' : 'text-danger'
                                            }`}>
                                            {candidate.score || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium text-gray-700">{candidate.rankingScore || 0}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {onStageChange ? (
                                            <select
                                                value={candidate.stage}
                                                onChange={(e) => onStageChange(candidate._id, e.target.value)}
                                                className={`text-xs font-medium px-3 py-1 rounded-full border-0 cursor-pointer ${getStageColor(candidate.stage)}`}
                                            >
                                                {['Applied', 'Shortlisted', 'Interview', 'Hired'].map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <span className={`text-xs font-medium px-3 py-1 rounded-full ${getStageColor(candidate.stage)}`}>
                                                {candidate.stage}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {onViewCandidate && (
                                            <button
                                                onClick={() => onViewCandidate(candidate)}
                                                className="text-xs text-primary hover:text-primary-dark font-medium bg-transparent border-0 cursor-pointer"
                                            >
                                                View
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CandidateTable;
