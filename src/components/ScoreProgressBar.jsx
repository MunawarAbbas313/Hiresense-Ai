const ScoreProgressBar = ({ label, score = 0, weight, color }) => {
    const getBarColor = () => {
        if (color) return color;
        if (score >= 80) return 'bg-success';
        if (score >= 60) return 'bg-warning';
        return 'bg-danger';
    };

    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                    {weight && (
                        <span className="text-xs text-gray-400">({weight}%)</span>
                    )}
                </div>
                <span className="text-sm font-semibold text-gray-900">{score}/100</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${getBarColor()}`}
                    style={{ width: `${Math.min(score, 100)}%` }}
                />
            </div>
        </div>
    );
};

export default ScoreProgressBar;
