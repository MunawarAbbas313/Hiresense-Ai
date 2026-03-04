const Loader = ({ fullScreen = false, size = 'md' }) => {
    const sizeClasses = {
        sm: 'w-5 h-5 border-2',
        md: 'w-8 h-8 border-3',
        lg: 'w-12 h-12 border-4',
    };

    const spinner = (
        <div
            className={`${sizeClasses[size]} border-gray-200 border-t-primary rounded-full animate-spin`}
            style={{ borderTopColor: 'var(--color-primary)' }}
        />
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/80 flex items-center justify-center z-50 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin"
                        style={{ borderTopColor: 'var(--color-primary)' }} />
                    <p className="text-sm text-gray-500 font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center p-8">
            {spinner}
        </div>
    );
};

export default Loader;
