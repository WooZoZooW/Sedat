'use client';

import { useLanguage } from '../context/LanguageContext';
import styles from './Hero.module.css';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={styles.heroBg} role="img" aria-label="Fahrschule Sedat in Duisburg"></div>
      <div className={styles.overlay}></div>
      <div className={styles.seasonGlow}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>
          {t('hero.title')} <span className="accent-text">Sedat</span>
        </h1>
        <p className={styles.subtitle}>
          {t('hero.subtitle')}
        </p>
        <div className={styles.buttons}>
          <a href="#contact" className={`${styles.primaryBtn} premium-gradient`}>{t('nav.join')}</a>
          <a href="#about" className={styles.secondaryBtn}>{t('nav.about')}</a>
        </div>
      </div>
    </section>
  );
}
