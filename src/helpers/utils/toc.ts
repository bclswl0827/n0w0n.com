export interface TocHeading {
    readonly id: string;
    readonly text: string;
    readonly level: number;
}

export const slugifyHeading = (text: string): string => {
    const slug = text
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    return slug || 'section';
};

export const collectHeadings = (container: HTMLElement): TocHeading[] => {
    const elements = container.querySelectorAll<HTMLHeadingElement>('h2, h3, h4');
    const seen = new Map<string, number>();
    const headings: TocHeading[] = [];

    elements.forEach((el) => {
        const text = el.textContent?.trim() ?? '';
        if (!text) {
            return;
        }
        const base = slugifyHeading(text);
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count + 1}`;
        el.id = id;
        headings.push({
            id,
            text,
            level: Number(el.tagName[1])
        });
    });

    return headings;
};
