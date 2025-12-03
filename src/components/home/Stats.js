'use client'

import { Award, Users, Briefcase, TrendingUp } from 'lucide-react'
import styles from './Stats.module.css'

export default function Stats() {
    const stats = [
        {
            icon: <Award size={32} />,
            number: '10+',
            label: 'Years of Excellence',
            description: 'Serving healthcare communities'
        },
        {
            icon: <Users size={32} />,
            number: '500+',
            label: 'Families Served',
            description: 'Trusted home care solutions'
        },
        {
            icon: <Briefcase size={32} />,
            number: '1000+',
            label: 'Professionals Placed',
            description: 'Building successful careers'
        },
        {
            icon: <TrendingUp size={32} />,
            number: '98%',
            label: 'Client Satisfaction',
            description: 'Consistently exceeding expectations'
        }
    ]

    return (
        <section className={styles.stats}>
            <div className="container">
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={styles.statIcon}>
                                {stat.icon}
                            </div>
                            <div className={styles.statNumber}>{stat.number}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
                            <div className={styles.statDescription}>{stat.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
