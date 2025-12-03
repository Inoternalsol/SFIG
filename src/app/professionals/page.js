'use client'

import React from 'react'
import ServicePage from '../../components/ServicePage'
import Link from 'next/link'
import { Stethoscope, Heart, User, ArrowRight, Briefcase, GraduationCap, Clock } from 'lucide-react'
import styles from '../employers/page.module.css' // Reusing the grid styles from employers page

export default function ProfessionalsPage() {
    const features = [
        {
            title: "Career Flexibility",
            description: "Choose from permanent, temporary, or contract roles that fit your lifestyle and career goals.",
            icon: <Clock size={32} />
        },
        {
            title: "Top-Tier Employers",
            description: "Gain access to exclusive opportunities at leading hospitals and healthcare facilities.",
            icon: <Briefcase size={32} />
        },
        {
            title: "Professional Growth",
            description: "Expand your skills and experience in diverse clinical environments.",
            icon: <GraduationCap size={32} />
        }
    ]

    const benefits = [
        "Competitive Compensation Rates",
        "Flexible Scheduling Options",
        "Diverse Work Environments",
        "Supportive Recruitment Team",
        "Quick Placement Process",
        "Career Development Opportunities"
    ]

    const services = [
        {
            title: "Registered Nurses (RN)",
            description: "Lead patient care in hospitals and long-term care settings.",
            link: "/professionals/registered-nurses",
            icon: <Stethoscope size={40} />
        },
        {
            title: "Registered Practical Nurses (RPN)",
            description: "Provide essential nursing care and support to patients.",
            link: "/professionals/registered-practical-nurses",
            icon: <Heart size={40} />
        },
        {
            title: "Personal Support Workers (PSW)",
            description: "Deliver compassionate daily care and assistance.",
            link: "/professionals/personal-support-workers",
            icon: <User size={40} />
        }
    ]

    return (
        <ServicePage
            title="Careers for Healthcare Professionals"
            subtitle="Find your perfect role and advance your career with SFIG."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="green"
            introduction="Your skills are in high demand. At SFIG, we connect dedicated healthcare professionals like you with rewarding opportunities across Canada. Whether you're an RN seeking a new challenge, an RPN looking for flexibility, or a PSW passionate about patient care, we are here to support your career journey."
            features={features}
            benefits={benefits}
            ctaTitle="Ready for Your Next Move?"
            ctaText="Browse our current openings and join our talent network."
            ctaButtonText="View Open Positions"
            ctaButtonLink="/careers"
        >
            <section className={styles.servicesSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Explore Opportunities By Role</h2>
                    <div className={styles.servicesGrid}>
                        {services.map((service, index) => (
                            <Link href={service.link} key={index} className={styles.serviceCard}>
                                <div className={styles.serviceIcon}>
                                    {service.icon}
                                </div>
                                <h3 className={styles.serviceTitle}>{service.title}</h3>
                                <p className={styles.serviceDescription}>{service.description}</p>
                                <div className={styles.learnMore}>
                                    View Role Details <ArrowRight size={16} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </ServicePage>
    )
}
