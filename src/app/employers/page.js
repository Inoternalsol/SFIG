'use client'

import React from 'react'
import ServicePage from '../../components/ServicePage'
import Link from 'next/link'
import { Users, Clock, FileCheck, Building2, Stethoscope, HeartPulse, ArrowRight } from 'lucide-react'
import styles from './page.module.css'

export default function EmployersPage() {
    const features = [
        {
            title: "Permanent Recruitment",
            description: "Find long-term team members who align with your culture and care standards.",
            icon: <Users size={32} />
        },
        {
            title: "Temporary Staffing",
            description: "Fill gaps quickly with qualified professionals for short-term needs.",
            icon: <Clock size={32} />
        },
        {
            title: "Contract-to-Hire",
            description: "Evaluate candidates on the job before making a permanent commitment.",
            icon: <FileCheck size={32} />
        }
    ]

    const benefits = [
        "Rigorous Screening & Vetting",
        "24/7 Support & Availability",
        "Compliance with Canadian Healthcare Standards",
        "Cost-Effective Staffing Solutions",
        "Rapid Response Times",
        "Dedicated Account Management"
    ]

    const services = [
        {
            title: "Permanent Talent",
            description: "Strategic recruitment for long-term success.",
            link: "/employers/permanent-talent",
            icon: <Users size={40} />
        },
        {
            title: "Temporary Talent",
            description: "Flexible staffing for peak periods and leaves.",
            link: "/employers/temporary-talent",
            icon: <Clock size={40} />
        },
        {
            title: "Contract To Hire",
            description: "Trial periods to ensure the perfect fit.",
            link: "/employers/contract-to-hire",
            icon: <FileCheck size={40} />
        },
        {
            title: "Hospital Staffing",
            description: "Specialized RNs, RPNs, and PSWs for acute care.",
            link: "/employers/hospital-staffing",
            icon: <Stethoscope size={40} />
        },
        {
            title: "Nursing Homes",
            description: "Compassionate staff for long-term care facilities.",
            link: "/employers/nursing-homes",
            icon: <HeartPulse size={40} />
        },
        {
            title: "Retirement Homes",
            description: "Supportive care professionals for seniors' residences.",
            link: "/employers/retirement-homes",
            icon: <Building2 size={40} />
        }
    ]

    return (
        <ServicePage
            title="Staffing Solutions for Employers"
            subtitle="Partnering with healthcare facilities to deliver excellence in patient care."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="navy"
            introduction="At SFIG, we understand that quality care starts with quality people. We provide comprehensive staffing solutions tailored to hospitals, long-term care facilities, and retirement homes across Canada. Whether you need immediate coverage or a long-term recruitment strategy, we are your trusted partner."
            features={features}
            benefits={benefits}
            ctaTitle="Ready to Build Your Team?"
            ctaText="Contact us today to discuss your staffing requirements."
            ctaButtonText="Request Staffing"
            ctaButtonLink="/staffing"
        >
            <section className={styles.servicesSection}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Our Specialized Services</h2>
                    <div className={styles.servicesGrid}>
                        {services.map((service, index) => (
                            <Link href={service.link} key={index} className={styles.serviceCard}>
                                <div className={styles.serviceIcon}>
                                    {service.icon}
                                </div>
                                <h3 className={styles.serviceTitle}>{service.title}</h3>
                                <p className={styles.serviceDescription}>{service.description}</p>
                                <div className={styles.learnMore}>
                                    Learn More <ArrowRight size={16} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </ServicePage>
    )
}
