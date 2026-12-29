'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { TranslationKey } from '../constants/translations';
import { getPromoDaysLeft } from '../lib/promo';
import styles from './Promotion.module.css';

const FEATURES: { icon: string; key: TranslationKey }[] = [
    { icon: '🚗', key: 'promo.feature1' },
    { icon: '🤝', key: 'promo.feature2' },
    { icon: '👤', key: 'promo.feature3' },
    { icon: '🎓', key: 'promo.feature4' },
];

const Promotion = () => {
    const { t } = useLanguage();
    const [isTossing, setIsTossing] = useState(false);
    const [daysLeft, setDaysLeft] = useState<number | null>(null);

    useEffect(() => {
        setDaysLeft(getPromoDaysLeft());
    }, []);

    const handleToss = () => {
        if (isTossing) return;
        setIsTossing(true);
        setTimeout(() => setIsTossing(false), 2500); // Sync with CSS duration
    };

    const urgencyTitle = daysLeft === null || daysLeft < 0
        ? null
        : daysLeft === 0
            ? t('promo.urgency.lastDay')
            : daysLeft === 1
                ? t('promo.urgency.day')
                : t('promo.urgency.days').replace('{days}', String(daysLeft));

    return (
        <section className={styles.promotionContainer}>
            {urgencyTitle && (
                <div className={styles.urgency} role="status">
                    <span className={styles.urgencyTitle}>⏳ {urgencyTitle} ⏳</span>
                    <span className={styles.urgencyText}>{t('promo.urgency.hurry')} 🚨</span>
                </div>
            )}

            <div className={styles.banner}>
                <div className={styles.decorativeShapes}>
                    <div className={styles.shape1}></div>
                    <div className={styles.shape2}></div>
                </div>
                
                <div className={styles.content}>
                    <span className={styles.tag}>{t('promo.title')}</span>
                    <h2 className={styles.title}>
                        WINTER<br />
                        <span className="accent-text">AKTION</span>
                    </h2>
                    <p className={styles.subtitle}>{t('promo.subtitle')}</p>
                    <ul className={styles.features}>
                        {FEATURES.map((feature) => (
                            <li key={feature.key} className={styles.featureItem}>
                                <span className={styles.featureIcon} aria-hidden="true">{feature.icon}</span>
                                {t(feature.key)}
                            </li>
                        ))}
                    </ul>
                </div>

                <div 
                    className={`${styles.priceCircle} ${isTossing ? styles.tossing : ''}`}
                    onClick={handleToss}
                >
                    <div className={styles.priceLabel}>Anmeldung</div>
                    <div className={styles.priceBefore}>statt 250 €</div>
                    <div className={styles.priceNow}>49 €</div>
                    <div className={styles.includes}>{t('promo.include')}</div>
                </div>
            </div>
        </section>
    );
};

export default Promotion;
