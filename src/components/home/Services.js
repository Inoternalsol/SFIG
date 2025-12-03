'use client'

import Link from 'next/link'
import { Heart, Users, Briefcase } from 'lucide-react'
import styles from './Services.module.css'

export default function Services() {
    const services = [
        {
            icon: <Heart size={48} />,
            title: 'Private Home Care',
            description: 'Compassionate, personalized care for your loved ones in the comfort of their own home.',
            link: '/private-care'
        },
        {
            icon: <Users size={48} />,
            title: 'Healthcare Staffing',
            description: 'Professional, vetted healthcare staff to meet your facility\'s urgent and ongoing needs.',
            link: '/staffing'
        },
        {
            icon: <Briefcase size={48} />,
            title: 'Career Opportunities',
            description: 'Join our team of dedicated healthcare professionals and make a difference every day.',
            link: '/careers'
        }
    ]

    return (
        <section className={`${styles.services} section`}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className="text-center">Our Services</h2>
                    <p className={styles.sectionSubtitle}>
                        Comprehensive healthcare solutions tailored to your needs
                    </p>
                </div>

                <div className={styles.servicesGrid}>
                    {services.map((service, index) => (
                        <Link href={service.link} key={index} className={styles.serviceCard}>
                            <div className={styles.serviceIcon}>
                                {service.icon}
                            </div>
                            <h3 className={styles.serviceTitle}>{service.title}</h3>
                            <p className={styles.serviceDescription}>{service.description}</p>
                            <span className={styles.learnMore}>Learn More →</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
