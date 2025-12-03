'use client'

import Button from '../Button'
import styles from './CTASection.module.css'

export default function CTASection() {
    return (
        <section className={styles.cta}>
            <div className="container">
                <div className={styles.ctaContent}>
                    <h2 className={styles.ctaHeadline}>Ready to Get Started?</h2>
                    <p className={styles.ctaSubheadline}>
                        Contact us today for a free consultation and discover how SFIG can help you
                    </p>
                    <Button variant="secondary" size="lg" href="/contact" className={styles.ctaButton}>
                        Contact Us Now
                    </Button>
                </div>
            </div>
        </section>
    )
}
