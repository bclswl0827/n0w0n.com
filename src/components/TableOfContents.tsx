import { mdiChevronDown, mdiFormatListBulleted } from '@mdi/js';
import Icon from '@mdi/react';

import { TocHeading } from '../helpers/utils/toc';

interface TableOfContentsProps {
    readonly headings: readonly TocHeading[];
    readonly activeId: string;
    readonly onSelect: (id: string) => void;
    readonly variant: 'inline' | 'sidebar';
}

const indentClasses = ['pl-3', 'pl-6', 'pl-9'] as const;

export const TableOfContents = ({
    headings,
    activeId,
    onSelect,
    variant
}: TableOfContentsProps) => {
    if (headings.length < 2) {
        return null;
    }

    const baseLevel = Math.min(...headings.map((h) => h.level));

    const list = (
        <ul className="space-y-1.5 border-l border-rule">
            {headings.map((heading) => {
                const depth = Math.min(heading.level - baseLevel, indentClasses.length - 1);
                const isActive = heading.id === activeId;
                return (
                    <li key={heading.id}>
                        <button
                            type="button"
                            onClick={() => onSelect(heading.id)}
                            aria-current={isActive ? 'location' : undefined}
                            className={`-ml-px block w-full break-words border-l-2 py-0.5 text-left leading-snug transition-colors hover:text-ink ${
                                indentClasses[depth]
                            } ${
                                isActive
                                    ? 'border-ink text-ink'
                                    : 'border-transparent text-muted'
                            }`}
                        >
                            {heading.text}
                        </button>
                    </li>
                );
            })}
        </ul>
    );

    if (variant === 'sidebar') {
        return (
            <nav
                aria-label="Table of contents"
                className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-2 text-xs"
            >
                <div className="mb-3 flex items-center gap-1.5 font-semibold uppercase tracking-wider text-muted">
                    <Icon path={mdiFormatListBulleted} size={0.65} aria-hidden="true" />
                    <span>Contents</span>
                </div>
                {list}
            </nav>
        );
    }

    return (
        <details
            open
            className="group rounded border border-rule bg-surface/50 px-4 py-3 text-sm"
        >
            <summary className="flex cursor-pointer select-none list-none items-center justify-between font-medium text-ink [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                    <Icon path={mdiFormatListBulleted} size={0.7} aria-hidden="true" />
                    <span>Contents</span>
                </span>
                <Icon
                    path={mdiChevronDown}
                    size={0.8}
                    aria-hidden="true"
                    className="text-muted transition-transform group-open:rotate-180"
                />
            </summary>
            <nav aria-label="Table of contents" className="mt-3">
                {list}
            </nav>
        </details>
    );
};
