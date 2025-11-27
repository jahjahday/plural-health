export const SkeletonRow = () => (
    <div className="animate-pulse flex justify-between gap-4 items-center py-4 px-4 mb-3 bg-white rounded-lg">
        {Array(6)
            .fill(null)
            .map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 py-8 rounded w-1/6"></div>
            ))}
    </div>
);
