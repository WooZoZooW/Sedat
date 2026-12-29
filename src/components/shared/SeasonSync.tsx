'use client';

import { useEffect } from 'react';
import { resolveSeason } from '../../lib/season';

export default function SeasonSync() {
    useEffect(() => {
        const apply = () => {
            document.documentElement.setAttribute('data-season', resolveSeason());
        };

        apply();

        const interval = window.setInterval(apply, 60 * 60 * 1000);
        const handleVisibility = () => {
            if (document.visibilityState === 'visible') apply();
        };

        document.addEventListener('visibilitychange', handleVisibility);
        window.addEventListener('focus', apply);

        return () => {
            window.clearInterval(interval);
            document.removeEventListener('visibilitychange', handleVisibility);
            window.removeEventListener('focus', apply);
        };
    }, []);

    return null;
}
