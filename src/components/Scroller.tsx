import { mdiArrowUp } from '@mdi/js';
import Icon from '@mdi/react';
import { useCallback, useEffect, useState } from 'react';

interface ScrollerProps {
    readonly threshold?: number;
}

export const Scroller = ({ threshold = 100 }: ScrollerProps) => {
    const [showButton, setShowButton] = useState(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleButton = useCallback(() => {
        setShowButton(window.scrollY > threshold);
    }, [threshold]);

    useEffect(() => {
        document.addEventListener('scroll', toggleButton);
        return () => {
            document.removeEventListener('scroll', toggleButton);
        };
    }, [toggleButton]);

    return (
        <button
            aria-label="Back to top"
            className={`bottom-4 right-3 flex size-10 items-center justify-center rounded-full border border-rule bg-paper ${
                showButton ? 'fixed' : 'hidden'
            }`}
            onClick={scrollToTop}
        >
            <Icon path={mdiArrowUp} size={1} />
        </button>
    );
};
