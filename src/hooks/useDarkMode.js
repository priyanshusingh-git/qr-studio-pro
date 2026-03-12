import { useState, useEffect, useCallback } from 'react';

export default function useDarkMode() {
    const [dark, setDark] = useState(() => {
        const saved = localStorage.getItem('qr-studio-dark');
        if (saved !== null) return saved === 'true';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('qr-studio-dark', dark);
    }, [dark]);

    const toggle = useCallback(() => setDark(d => !d), []);

    return { dark, toggle };
}
