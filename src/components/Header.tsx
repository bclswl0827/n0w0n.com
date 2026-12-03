import { mdiBrightnessAuto, mdiWeatherNight, mdiWeatherSunny } from '@mdi/js';
import Icon from '@mdi/react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
    baseUrl: string;
    title: string;
    links: Array<{ name: string; link: string }>;
}

const modes = ['system', 'light', 'dark'] as const;
type Theme = (typeof modes)[number];
const icons = { system: mdiBrightnessAuto, light: mdiWeatherSunny, dark: mdiWeatherNight };

export const Header = ({ baseUrl, title, links }: HeaderProps) => {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = document.documentElement.dataset.theme;
        return saved === 'light' || saved === 'dark' ? saved : 'system';
    });
    useEffect(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        const apply = () =>
            document.documentElement.classList.toggle(
                'dark',
                theme === 'dark' || (theme === 'system' && media.matches)
            );
        document.documentElement.dataset.theme = theme;
        apply();
        if (theme === 'system') {
            media.addEventListener('change', apply);
            return () => media.removeEventListener('change', apply);
        }
    }, [theme]);
    const next = modes[(modes.indexOf(theme) + 1) % modes.length];
    const label = `Theme: ${theme}. Switch to ${next} mode`;
    const toggle = () => {
        try {
            localStorage.setItem('theme', next);
        } catch {
            /* Storage is optional. */
        }
        setTheme(next);
    };
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-rule py-5">
            <Link className="font-editorial text-2xl font-semibold" to={baseUrl}>
                {title}
            </Link>
            <nav
                aria-label="Main navigation"
                className="flex flex-wrap items-center gap-4 text-sm text-muted [&_.active]:underline"
            >
                {links.map(({ name, link }) => (
                    <NavLink end key={link} to={link}>
                        {name}
                    </NavLink>
                ))}
                <button
                    type="button"
                    className="grid size-10 place-items-center rounded border border-rule bg-paper hover:bg-surface hover:text-ink"
                    onClick={toggle}
                    aria-label={label}
                    title={label}
                >
                    <Icon path={icons[theme]} size={0.9} aria-hidden="true" />
                </button>
            </nav>
        </header>
    );
};
