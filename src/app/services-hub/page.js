'use client'

import React from 'react'
import PageHero from '../../components/PageHero'
import Link from 'next/link'
import { Users, Clock, Heart, Building2, Stethoscope, ArrowRight, CheckCircle } from 'lucide-react'
import styles from './page.module.css'

export default function ServicesHub() {
    const stats = [
        { number: "500+", label: "Placements" },
        { number: "50+", label: "Partner Facilities" },
        { number: "24/7", label: "Support Available" },
        { number: "98%", label: "Client Satisfaction" }
    ]

    const services = [
        {
            title: "For Employers",
            description: "Comprehensive staffing solutions for hospitals, nursing homes, and retirement communities.",
            icon: <Building2 size={40} />,
            link: "/employers",
            features: ["Permanent Recruitment", "Temporary Staffing", "Contract-to-Hire"]
        },
        {
            title: "For Professionals",
            description: "Rewarding career opportunities for RNs, RPNs, and PSWs across Canada.",
            icon: <Stethoscope size={40} />,
            link: "/professionals",
            features: ["Top Compensation", "Flexible Shifts", "Career Growth"]
        },
        {
            title: "Private Home Care",
            description: "Compassionate, personalized care delivered in the comfort of your own home.",
            icon: <Heart size={40} />,
            link: "/private-care",
            features: ["Personal Care", "Companionship", "Nursing Support"]
        }
    ]

    return (
        <div className={styles.servicesPage}>
            <PageHero
                title="Our Services"
                subtitle="Comprehensive healthcare solutions for facilities, professionals, and families."
                backgroundImage="/images/healthcare_team_1764628084091.png"
                overlayColor="navy"
            />

            <section className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <div className={styles.statNumber}>{stat.number}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.mainServices}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>Connecting Care, Quality, and People</h2>
                        <p>Whether you need to staff a facility, find your next role, or arrange care for a loved one, SFIG is your trusted partner.</p>
                    </div>

                    <div className={styles.servicesGrid}>
                        {services.map((service, index) => (
                            <div key={index} className={styles.serviceCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrapper}>
                                        {service.icon}
                                    </div>
                                    <h3>{service.title}</h3>
                                </div>
                                <p className={styles.description}>{service.description}</p>
                                <ul className={styles.featureList}>
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <CheckCircle size={16} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link href={service.link} className={styles.cardLink}>
                                    Explore Services <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.ctaSection}>
                <div className={styles.ctaContent}>
                    <h2>Ready to Get Started?</h2>
                    <p>Contact our team today to discuss your specific needs.</p>
                    <div className={styles.ctaButtons}>
                        <Link href="/contact" className="btn btn-primary">
                            Contact Us
                        </Link>
                        <Link href="/staffing" className="btn btn-outline-white">
                            Request Staffing
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
