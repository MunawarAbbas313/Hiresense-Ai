import { useState } from 'react';

const stages = ['Applied', 'Shortlisted', 'Interview', 'Hired'];

const stageColors = {
    Applied: { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' },
    Shortlisted: { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-primary' },
    Interview: { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-warning' },
    Hired: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-success' },
};

const PipelineBoard = ({ candidates = [], onStageChange }) => {
    const [draggedCandidate, setDraggedCandidate] = useState(null);

    const getCandidatesByStage = (stage) =>
        candidates.filter((c) => c.stage === stage);

    const handleDragStart = (candidate) => {
        setDraggedCandidate(candidate);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (stage) => {
        if (draggedCandidate && draggedCandidate.stage !== stage) {
            onStageChange?.(draggedCandidate._id, stage);
        }
        setDraggedCandidate(null);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stages.map((stage) => {
                const stageCandidates = getCandidatesByStage(stage);
                const colors = stageColors[stage];

                return (
                    <div
                        key={stage}
                        className={`rounded-xl ${colors.bg} border ${colors.border} min-h-[200px]`}
                        onDragOver={handleDragOver}
                        onDrop={() => handleDrop(stage)}
                    >
                        {/* Stage Header */}
                        <div className="p-4 border-b border-inherit">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2.5 h-2.5 rounded-full ${colors.badge}`} />
                                    <h3 className="text-sm font-semibold text-gray-700">{stage}</h3>
                                </div>
                                <span className="text-xs font-medium text-gray-400 bg-white px-2 py-0.5 rounded-full">
                                    {stageCandidates.length}
                                </span>
                            </div>
                        </div>

                        {/* Candidate Cards */}
                        <div className="p-3 space-y-2">
                            {stageCandidates.length === 0 ? (
                                <div className="text-center py-6">
                                    <p className="text-xs text-gray-400">Drop candidates here</p>
                                </div>
                            ) : (
                                stageCandidates.map((candidate) => (
                                    <div
                                        key={candidate._id}
                                        draggable
                                        onDragStart={() => handleDragStart(candidate)}
                                        className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm font-medium text-gray-800 truncate">
                                                {candidate.name || 'Unknown'}
                                            </p>
                                            <span className={`text-xs font-bold ${candidate.score >= 80 ? 'text-success' :
                                                    candidate.score >= 60 ? 'text-warning' : 'text-danger'
                                                }`}>
                                                {candidate.score || 0}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 truncate">{candidate.email || ''}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default PipelineBoard;
