const getScoreColor = (score) => {
    if (score >= 80) return { ring: '#16A34A', bg: 'bg-success/10', text: 'text-success' };
    if (score >= 60) return { ring: '#EAB308', bg: 'bg-warning/10', text: 'text-warning' };
    return { ring: '#DC2626', bg: 'bg-danger/10', text: 'text-danger' };
};

const ResumeScoreCard = ({ score = 0, title = 'Resume Score' }) => {
    const colors = getScoreColor(score);
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">{title}</h3>

            {/* Circular Score */}
            <div className="relative w-40 h-40 mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    {/* Background circle */}
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#E5E7EB" strokeWidth="8" />
                    {/* Score arc */}
                    <circle
                        cx="60" cy="60" r="54"
                        fill="none"
                        stroke={colors.ring}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-gray-900">{score}</span>
                    <span className="text-sm text-gray-500">out of 100</span>
                </div>
            </div>

            {/* Score Label */}
            <div className={`px-4 py-1.5 rounded-full ${colors.bg}`}>
                <span className={`text-sm font-semibold ${colors.text}`}>
                    {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Improvement'}
                </span>
            </div>
        </div>
    );
};

export default ResumeScoreCard;
