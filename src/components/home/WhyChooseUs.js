'use client'

import { Shield, Award, Heart, Clock } from 'lucide-react'
import styles from './WhyChooseUs.module.css'

export default function WhyChooseUs() {
    const reasons = [
        {
            icon: <Shield size={40} />,
            title: '100% Vetted Professionals',
            description: 'All our healthcare professionals undergo thorough background checks and verification.'
        },
        {
            icon: <Award size={40} />,
            title: 'Fully Credentialed',
            description: 'Licensed, certified, and continuously trained to provide the highest quality care.'
        },
        {
            icon: <Heart size={40} />,
            title: 'Compassionate Care',
            description: 'We match the right caregivers with your specific needs and preferences.'
        },
        {
            icon: <Clock size={40} />,
            title: '24/7 Support',
            description: 'Round-the-clock availability to ensure peace of mind for you and your family.'
        }
    ]

    return (
        <section className={`${styles.whyChooseUs} section section-alt`}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className="text-center">Why Choose SFIG</h2>
                    <p className={styles.sectionSubtitle}>
                        Your trusted partner in healthcare solutions
                    </p>
                </div>

                <div className={styles.reasonsGrid}>
                    {reasons.map((reason, index) => (
                        <div key={index} className={styles.reasonCard}>
                            <div className={styles.reasonIcon}>
                                {reason.icon}
                            </div>
                            <h3 className={styles.reasonTitle}>{reason.title}</h3>
                            <p className={styles.reasonDescription}>{reason.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
