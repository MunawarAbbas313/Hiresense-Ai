const SkillTags = ({ skills = [], variant = 'default', label }) => {
    const variants = {
        default: 'bg-primary/10 text-primary',
        success: 'bg-success/10 text-success',
        warning: 'bg-warning/10 text-warning',
        danger: 'bg-danger/10 text-danger',
        neutral: 'bg-gray-100 text-gray-600',
    };

    if (skills.length === 0) return null;

    return (
        <div>
            {label && <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>}
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                    <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${variants[variant] || variants.default}`}
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default SkillTags;
