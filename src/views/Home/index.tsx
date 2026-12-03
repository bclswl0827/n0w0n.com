import Icon from '@mdi/react';
import { Link, useSearchParams } from 'react-router-dom';

import { Markdown } from '../../components/Markdown';
import { GlobalConfig } from '../../config/global';
import { IBlogPostSummary } from '../../config/post';
import { getTimeString } from '../../helpers/utils/getTimeString';

const Home = () => {
    const { posts_per_page: postsPerPage } = GlobalConfig.site_settings;
    const { name, avatar, description, links } = GlobalConfig.author_settings;
    const posts = process.env.__POSTS__ as unknown as IBlogPostSummary[];
    const [params, setParams] = useSearchParams();
    const requestedPage = parseInt(params.get('page') ?? '', 10) || 1;
    const setPage = (next: number) => {
        const updated = new URLSearchParams(params);
        if (next === 1) {
            updated.delete('page');
        } else {
            updated.set('page', String(next));
        }
        setParams(updated);
    };
    const pages = Math.ceil(posts.length / postsPerPage);
    const page = Math.max(1, Math.min(requestedPage, pages));
    return (
        <>
            <header className="mb-12 flex flex-wrap items-center gap-4">
                <img className="rounded-full" src={avatar} alt="" width="60" height="60" />
                <div>
                    <h1>{name}</h1>
                    <p className="text-muted">{description}</p>
                </div>
                <div className="flex gap-3">
                    {links.map(({ name, icon, link }) => (
                        <a
                            key={link}
                            href={link}
                            aria-label={name}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Icon path={icon} size={0.85} />
                        </a>
                    ))}
                </div>
            </header>
            <h2 className="section-label">Latest posts</h2>
            {posts.slice((page - 1) * postsPerPage, page * postsPerPage).map((post) => (
                <article className="entry" key={post.slug}>
                    <h2>
                        <Link to={`/post/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-sm text-muted">
                        {getTimeString(post.created_at)} · {post.words.toLocaleString()} words
                        {post.updated_at !== post.created_at &&
                            ` · Updated ${getTimeString(post.updated_at)}`}
                    </p>
                    <Markdown>{post.summary}</Markdown>
                    <Link className="inline-block text-muted underline" to={`/post/${post.slug}`}>
                        Read more →
                    </Link>
                </article>
            ))}
            {!posts.length && <p>No posts yet.</p>}
            {pages > 1 && (
                <nav
                    aria-label="Pagination"
                    className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted"
                >
                    <button
                        className="pager-button"
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        Previous
                    </button>
                    <span>
                        Page {page}/{pages}
                    </span>
                    <button
                        className="pager-button"
                        disabled={page === pages}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </nav>
            )}
        </>
    );
};
export default Home;
