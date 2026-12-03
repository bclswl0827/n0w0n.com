import { mdiClockCheck, mdiClockEdit, mdiTypewriter } from '@mdi/js';
import Icon from '@mdi/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';

import { Error } from '../../components/Error';
import { Markdown } from '../../components/Markdown';
import { TableOfContents } from '../../components/TableOfContents';
import { GlobalConfig } from '../../config/global';
import { IBlogPostData } from '../../config/post';
import { getTimeString } from '../../helpers/utils/getTimeString';
import { collectHeadings, TocHeading } from '../../helpers/utils/toc';

const Post = () => {
    const [error, setError] = useState('');
    const [headings, setHeadings] = useState<TocHeading[]>([]);
    const [activeId, setActiveId] = useState('');
    const articleRef = useRef<HTMLDivElement>(null);
    const scrollLockRef = useRef<number>(0);
    const [postData, setPostData] = useState<IBlogPostData>({
        title: '',
        created_at: 0,
        updated_at: 0,
        words: 0,
        content: ''
    });
    const getPostData = async (article: string) => {
        setError('');
        try {
            const postHashes = process.env.__POST_HASHES__ as unknown as Record<string, string>;
            const version = postHashes[article];
            const url = version ? `/data/${article}.json?v=${version}` : `/data/${article}.json`;
            const res = await fetch(url);
            if (!res.ok) {
                setError(`HTTP ${res.status}`);
                return;
            }
            setPostData(await res.json());
        } catch (err: unknown) {
            setError(String(err));
        }
    };

    const article = useParams().post;
    useEffect(() => {
        getPostData(article!);
    }, [article]);

    const { title: siteTitle } = GlobalConfig.site_settings;
    useEffect(() => {
        if (postData.title) {
            document.title = `${postData.title} - ${siteTitle}`;
        }
    }, [postData, siteTitle]);
    useEffect(() => {
        if (error.length) {
            document.title = `Error occurred while loading post - ${siteTitle}`;
        }
    }, [error, siteTitle]);

    // Setup canonical link
    const { pathname } = useLocation();
    useEffect(() => {
        if (postData.content) {
            const url = new URL(window.location.href);
            url.pathname = pathname.replace(/\/+$/, '');
            url.search = '';
            url.hash = '';

            let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
            if (link) {
                link.href = url.toString();
            } else {
                link = document.createElement('link');
                link.href = url.toString();
                link.rel = 'canonical';
                document.head.appendChild(link);
            }
        }
    }, [pathname, postData.content]);

    // Setup comment system
    useEffect(() => {
        const commentContainer = document.getElementById('utterances-container');
        if (postData.content && commentContainer) {
            const script = document.createElement('script');
            script.src = 'https://utteranc.es/client.js';
            script.setAttribute('repo', 'bclswl0827/n0w0n.com');
            script.setAttribute('issue-term', 'url');
            const theme = () =>
                document.documentElement.classList.contains('dark')
                    ? 'github-dark'
                    : 'github-light';
            script.setAttribute('theme', theme());
            script.setAttribute('crossorigin', 'anonymous');
            script.setAttribute('async', 'true');
            commentContainer.appendChild(script);
            const sync = () =>
                commentContainer
                    .querySelector('iframe')
                    ?.contentWindow?.postMessage(
                        { type: 'set-theme', theme: theme() },
                        'https://utteranc.es'
                    );
            const observer = new MutationObserver(sync);
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class']
            });
            commentContainer.addEventListener('load', sync, true);
            return () => {
                observer.disconnect();
                commentContainer.removeEventListener('load', sync, true);
                commentContainer.replaceChildren();
            };
        }
    }, [postData.content]);

    // Extract article headings for table of contents and track active section on scroll
    useEffect(() => {
        if (!postData.content || !articleRef.current) {
            setHeadings([]);
            setActiveId('');
            return;
        }

        const extracted = collectHeadings(articleRef.current);
        setHeadings(extracted);
        if (extracted.length === 0) {
            setActiveId('');
            return;
        }

        let frame = 0;
        const updateActive = () => {
            frame = 0;
            if (Date.now() < scrollLockRef.current) {
                return;
            }
            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (atBottom) {
                setActiveId(extracted[extracted.length - 1].id);
                return;
            }
            let current = extracted[0].id;
            for (const item of extracted) {
                const el = document.getElementById(item.id);
                if (el && el.getBoundingClientRect().top <= 100) {
                    current = item.id;
                }
            }
            setActiveId((prev) => (prev === current ? prev : current));
        };

        const onScroll = () => {
            if (!frame) {
                frame = window.requestAnimationFrame(updateActive);
            }
        };

        const onScrollEnd = () => {
            scrollLockRef.current = 0;
        };

        updateActive();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        window.addEventListener('scrollend', onScrollEnd, { passive: true });
        return () => {
            if (frame) {
                window.cancelAnimationFrame(frame);
            }
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            window.removeEventListener('scrollend', onScrollEnd);
        };
    }, [postData.content]);

    const handleSelectHeading = useCallback((id: string) => {
        const target = document.getElementById(id);
        if (!target) {
            return;
        }
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 24);
        scrollLockRef.current = prefersReducedMotion ? 0 : Date.now() + 700;
        setActiveId(id);
        window.scrollTo({
            top,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    }, []);

    return !error.length ? (
        <div className="space-y-4">
            <h1>{postData.title || 'Loading...'}</h1>

            {postData.content && (
                <>
                    <div className="flex flex-col text-sm text-muted sm:flex-row">
                        <div className="flex flex-row items-center space-x-1 sm:mr-2">
                            <Icon path={mdiClockCheck} size={0.7} />
                            <span>{getTimeString(postData.created_at)}</span>
                        </div>
                        {postData.created_at !== postData.updated_at && (
                            <div className="flex flex-row items-center space-x-1 sm:mr-2">
                                <Icon path={mdiClockEdit} size={0.7} />
                                <span>{getTimeString(postData.updated_at)}</span>
                            </div>
                        )}
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiTypewriter} size={0.7} />
                            <span>{postData.words.toLocaleString()} words</span>
                        </div>
                    </div>

                    <div className="xl:hidden">
                        <TableOfContents
                            headings={headings}
                            activeId={activeId}
                            onSelect={handleSelectHeading}
                            variant="inline"
                        />
                    </div>

                    <div className="relative py-4">
                        <div ref={articleRef}>
                            <Markdown>{postData.content}</Markdown>
                        </div>

                        <aside className="hidden xl:absolute xl:bottom-4 xl:left-[calc(100%+2rem)] xl:top-4 xl:block xl:w-52">
                            <TableOfContents
                                headings={headings}
                                activeId={activeId}
                                onSelect={handleSelectHeading}
                                variant="sidebar"
                            />
                        </aside>
                    </div>

                    <div id="utterances-container" className="w-full" />
                </>
            )}
        </div>
    ) : (
        <Error
            code={404}
            debug={error}
            heading={'Post Not Found'}
            content={'The requested post could not be found.'}
            action={{ onClick: () => window.history.back(), label: 'Go back' }}
        />
    );
};

export default Post;
