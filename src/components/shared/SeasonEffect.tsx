import type { Season } from '../../lib/season';
import styles from './SeasonEffect.module.css';

type ParticleKind = 'crystal' | 'dot' | 'leaf';

interface Particle {
    id: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
    kind: ParticleKind;
}

function rand(seed: number): number {
    let x = Math.imul(seed + 1, 0x9e3779b1) >>> 0;
    x ^= x >>> 15;
    x = Math.imul(x, 0x85ebca6b) >>> 0;
    x ^= x >>> 13;
    x = Math.imul(x, 0xc2b2ae35) >>> 0;
    x ^= x >>> 16;
    return (x >>> 8) / 0x1000000;
}

function buildParticles(season: Season, offset: number): Particle[] {
    return Array.from({ length: season === 'autumn' ? 16 : 30 }, (_, i) => {
        const seed = offset + i * 7;
        const isAutumn = season === 'autumn';
        const kind: ParticleKind = isAutumn
            ? 'leaf'
            : i % 3 === 0
                ? 'crystal'
                : 'dot';

        const size = isAutumn
            ? Math.round(10 + rand(seed + 2) * 8)
            : Math.round(10 + rand(seed + 2) * 14);

        return {
            id: i,
            left: Math.round((2 + rand(seed + 1) * 94) * 10) / 10,
            size,
            duration: Math.round(((isAutumn ? 8 : 7) + rand(seed + 3) * 8) * 10) / 10,
            delay: Math.round(-(rand(seed + 4) * 16) * 10) / 10,
            opacity: Math.round((0.45 + rand(seed + 5) * 0.5) * 100) / 100,
            kind,
        };
    });
}

const GROUPS: { season: Season; className: string; particles: Particle[] }[] = [
    { season: 'winter', className: styles.winter, particles: buildParticles('winter', 100) },
    { season: 'autumn', className: styles.autumn, particles: buildParticles('autumn', 400) },
];

export default function SeasonEffect() {
    return (
        <div className={styles.container} aria-hidden="true">
            {GROUPS.map((group) => (
                <div key={group.season} className={`${styles.group} ${group.className}`}>
                    {group.particles.map((particle) => {
                        const isCrystal = particle.kind === 'crystal';
                        return (
                            <span
                                key={particle.id}
                                className={`${styles.particle} ${styles[particle.kind]}`}
                                style={{
                                    left: `${particle.left}%`,
                                    fontSize: isCrystal ? `${particle.size}px` : undefined,
                                    width: isCrystal
                                        ? undefined
                                        : `${Math.max(5, Math.round(particle.size * (particle.kind === 'dot' ? 0.45 : 1)))}px`,
                                    height: isCrystal
                                        ? undefined
                                        : `${Math.max(5, Math.round(particle.size * (particle.kind === 'dot' ? 0.45 : 1)))}px`,
                                    animationDuration: `${particle.duration}s`,
                                    animationDelay: `${particle.delay}s`,
                                    opacity: particle.opacity,
                                }}
                            >
                                {isCrystal ? '❄' : ''}
                            </span>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
