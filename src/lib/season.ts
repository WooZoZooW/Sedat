export type Season = 'neutral' | 'autumn' | 'winter';

export const SEASONS: Season[] = ['neutral', 'autumn', 'winter'];

export function getSeason(date: Date = new Date()): Season {
    const month = date.getMonth();
    if (month >= 8 && month <= 10) return 'autumn';
    if (month === 11 || month <= 1) return 'winter';
    return 'neutral';
}

export function normalizeSeason(value: string | null | undefined): Season | null {
    return value === 'neutral' || value === 'autumn' || value === 'winter'
        ? value
        : null;
}

export function resolveSeason(): Season {
    if (typeof window === 'undefined') return getSeason();
    const override = normalizeSeason(new URLSearchParams(window.location.search).get('season'));
    return override ?? getSeason();
}
