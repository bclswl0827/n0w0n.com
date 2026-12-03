import 'katex/dist/katex.min.css';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

import { Fancybox } from '@fancyapps/ui';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import { Code } from './Code';

// react-markdown passes its AST node alongside the actual HTML attributes.
function domProps<T extends { node?: unknown }>(props: T) {
    const attributes = { ...props };
    delete attributes.node;
    return attributes;
}

interface MarkdownProps {
    readonly className?: string;
    readonly children: string;
}

export const Markdown = ({ className, children }: MarkdownProps) => {
    useEffect(() => {
        Fancybox.bind('[data-viewer]');
        return () => {
            Fancybox.destroy();
        };
    }, []);

    return (
        <ReactMarkdown
            className={`text-md prose max-w-[100%] break-words dark:prose-invert lg:prose-base ${className ?? ''}`}
            children={children}
            components={{
                a: (props) => (
                    <a target="_blank" rel="noreferrer" {...domProps(props)}>
                        {props.children}
                    </a>
                ),
                img: (props) => (
                    <a
                        className="flex flex-col items-center"
                        href={props.src}
                        data-viewer
                        data-caption={props.alt}
                    >
                        <img className="max-w-full" {...domProps(props)} alt={props.alt} />
                        <span className="-mt-6 text-sm">{props.alt}</span>
                    </a>
                ),
                pre: (props) => (
                    <pre
                        className="overflow-x-auto whitespace-pre bg-surface p-4 text-ink [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
                        {...domProps(props)}
                    />
                ),
                code: ({ className, children }) => {
                    const match = /language-(\w+)/.exec(className ?? '');
                    const lang = match !== null ? match[1] : '';
                    const code = String(children);
                    return match ? (
                        <Code language={lang} fileName={`snippet_${Date.now()}.txt`}>
                            {code}
                        </Code>
                    ) : (
                        <code className="rounded-sm bg-surface px-2 py-0.5 font-mono text-ink">
                            {code.replace(/\n$/, '')}
                        </code>
                    );
                },
                table: (props) => (
                    <table
                        className="block overflow-x-auto whitespace-nowrap"
                        {...domProps(props)}
                    />
                )
            }}
            urlTransform={(url) => url}
            rehypePlugins={[rehypeKatex, rehypeRaw]}
            remarkPlugins={[remarkGfm, remarkMath]}
        />
    );
};
