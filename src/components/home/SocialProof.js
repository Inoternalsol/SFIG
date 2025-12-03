'use client'

import { Shield, Award, Heart } from 'lucide-react'
import styles from './SocialProof.module.css'

export default function SocialProof() {
    const trustBadges = [
        {
            icon: <Shield size={40} />,
            title: '100% Vetted',
            description: 'All professionals thoroughly screened'
        },
        {
            icon: <Award size={40} />,
            title: 'Credentialed',
            description: 'Fully licensed and certified'
        },
        {
            icon: <Heart size={40} />,
            title: 'Compassionate Care',
            description: 'Dedicated to excellence'
        }
    ]

    return (
        <section className={`${styles.socialProof} section`}>
            <div className="container">
                <h2 className="text-center">Trust Signals</h2>
                <p className={styles.subtitle}>
                    Your trusted partner in healthcare solutions
                </p>

                <div className={styles.badgesGrid}>
                    {trustBadges.map((badge, index) => (
                        <div key={index} className={styles.badge}>
                            <div className={styles.badgeIcon}>
                                {badge.icon}
                            </div>
                            <h3 className={styles.badgeTitle}>{badge.title}</h3>
                            <p className={styles.badgeDescription}>{badge.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
