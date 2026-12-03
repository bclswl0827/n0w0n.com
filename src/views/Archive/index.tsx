import { Link } from 'react-router-dom';

import { IBlogPostSummary } from '../../config/post';

const Archive = () => {
    const postsSummary = process.env.__POSTS__ as unknown as IBlogPostSummary[];
    const groupedPosts = postsSummary.reduce(
        (acc, post) => {
            const year = new Date(post.created_at).getFullYear();
            if (!acc[year]) {
                acc[year] = [];
            }
            acc[year].push(post);
            return acc;
        },
        {} as Record<number, IBlogPostSummary[]>
    );

    const sortedYears = Object.keys(groupedPosts).sort((a, b) => Number(b) - Number(a));

    return (
        <div className="space-y-8">
            <h1>Post Archive</h1>

            {sortedYears.map((year) => (
                <div key={year} className="mb-8">
                    <h2 className="section-label mb-4">{year}</h2>
                    <ul className="space-y-4">
                        {groupedPosts[Number(year)].map((post) => (
                            <li key={post.slug} className="">
                                <Link to={`/post/${post.slug}`} className="text-lg">
                                    {post.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default Archive;
