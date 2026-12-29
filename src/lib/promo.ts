// Winteraktion endet laut aktuellem Aushang am 31.12.2026 (Ende des Tages).
export const PROMO_END_DATE = { year: 2026, month: 11, day: 31 } as const;

export function getPromoDaysLeft(now: Date = new Date()): number {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(PROMO_END_DATE.year, PROMO_END_DATE.month, PROMO_END_DATE.day);
    return Math.round((end.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
}
