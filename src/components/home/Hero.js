'use client'

import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroOverlay}></div>
            <div className={styles.heroContent}>
                <div className="container">
                    <div className={styles.heroText}>
                        <h1 className={styles.heroHeadline}>
                            Strategic Care Solutions for Your Family
                        </h1>
                        <p className={styles.heroSubheadline}>
                            Empowering Hospitals, Supporting Families, Building Careers
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
