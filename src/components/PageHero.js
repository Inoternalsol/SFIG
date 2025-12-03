'use client'

import styles from './PageHero.module.css'

export default function PageHero({
    title,
    subtitle,
    backgroundImage = '/images/healthcare_team_1764628084091.png',
    overlayColor = 'navy'
}) {
    const overlayClass = overlayColor === 'green'
        ? styles.heroOverlayGreen
        : styles.heroOverlayNavy

    return (
        <section
            className={styles.hero}
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className={overlayClass}></div>
            <div className={styles.heroContent}>
                <div className="container">
                    <div className={styles.heroText}>
                        <h1 className={styles.heroTitle}>{title}</h1>
                        {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
                    </div>
                </div>
            </div>
        </section>
    )
}
