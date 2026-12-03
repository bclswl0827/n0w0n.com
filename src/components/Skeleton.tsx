import { useEffect, useState } from 'react';

export const Skeleton = () => {
    const [skeletonRows, setSkeletonRows] = useState(2);

    useEffect(() => {
        const rows = Math.floor(0.6 * (window.innerHeight / 100));
        setSkeletonRows(rows > 0 ? rows : 2);
    }, []);

    return (
        <div className="mx-auto my-auto max-h-screen max-w-3xl animate-fade space-y-3 overflow-y-hidden p-8 px-10">
            {[...new Array(skeletonRows)].map((_, index) => (
                <div key={index} className="animate-pulse space-y-3">
                    <div className="mb-4 h-2.5 w-32 rounded-full bg-gray-200 dark:bg-gray-400"></div>
                    <div className="h-2 rounded-full bg-gray-300 dark:bg-gray-400" />
                    <div className="h-2 rounded-full bg-gray-300 dark:bg-gray-400" />
                    <div className="h-2 rounded-full bg-gray-300 dark:bg-gray-400" />
                    <div className="h-2 rounded-full bg-gray-300 dark:bg-gray-400" />
                    <div className="h-2 rounded-full bg-gray-300 dark:bg-gray-400" />
                </div>
            ))}
        </div>
    );
};
