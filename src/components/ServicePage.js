'use client'

import React from 'react'
import PageHero from './PageHero'
import Button from './Button'
import { CheckCircle, ArrowRight } from 'lucide-react'
import styles from './ServicePage.module.css'

export default function ServicePage({
    title,
    subtitle,
    heroImage,
    heroOverlay = "navy",
    introduction,
    features = [],
    benefits = [],
    ctaTitle,
    ctaText,
    ctaButtonText = "Contact Us",
    ctaButtonLink = "/contact",
    children
}) {
    return (
        <div className={styles.servicePage}>
            <PageHero
                title={title}
                subtitle={subtitle}
                backgroundImage={heroImage}
                overlayColor={heroOverlay}
            />

            <section className={styles.introSection}>
                <div className="container">
                    <div className={styles.introContent}>
                        <p className={styles.introText}>{introduction}</p>
                    </div>
                </div>
            </section>

            {features.length > 0 && (
                <section className={styles.featuresSection}>
                    <div className="container">
                        <h2 className={styles.sectionTitle}>Key Features</h2>
                        <div className={styles.featuresGrid}>
                            {features.map((feature, index) => (
                                <div key={index} className={styles.featureCard}>
                                    <div className={styles.featureIcon}>
                                        {feature.icon || <CheckCircle size={32} />}
                                    </div>
                                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                                    <p className={styles.featureDescription}>{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {children}

            {benefits.length > 0 && (
                <section className={styles.benefitsSection}>
                    <div className="container">
                        <div className={styles.benefitsContent}>
                            <h2 className={styles.sectionTitle}>Why Choose SFIG?</h2>
                            <ul className={styles.benefitsList}>
                                {benefits.map((benefit, index) => (
                                    <li key={index} className={styles.benefitItem}>
                                        <CheckCircle className={styles.benefitIcon} size={24} />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            )}

            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>{ctaTitle || "Ready to Get Started?"}</h2>
                        <p>{ctaText || "Contact us today to discuss your needs and find the perfect solution."}</p>
                        <div className={styles.ctaButtons}>
                            <Button size="lg" href={ctaButtonLink}>
                                {ctaButtonText} <ArrowRight size={20} />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
