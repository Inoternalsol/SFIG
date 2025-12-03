'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { HeartPulse, Activity, ShieldAlert, Stethoscope } from 'lucide-react'

export default function HospitalStaffingPage() {
    const features = [
        {
            title: "Acute Care Expertise",
            description: "Our professionals are experienced in fast-paced hospital environments, including ER, ICU, and Med-Surg.",
            icon: <Activity size={32} />
        },
        {
            title: "Rapid Response Teams",
            description: "We can deploy staff quickly to manage unexpected surges in patient volume or critical shortages.",
            icon: <ShieldAlert size={32} />
        },
        {
            title: "Specialized Skills",
            description: "Access RNs and RPNs with certifications in critical care, emergency, and other specialties.",
            icon: <Stethoscope size={32} />
        }
    ]

    const benefits = [
        "Maintain Safe Patient-to-Staff Ratios",
        "Ensure Continuity of Critical Care",
        "Reduce Wait Times and Bottlenecks",
        "Strict Adherence to Hospital Protocols",
        "24/7 Staffing Support",
        "Seamless EMR Integration"
    ]

    return (
        <ServicePage
            title="Hospital Staffing Solutions"
            subtitle="Critical care staffing for acute care environments."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="navy"
            introduction="Hospitals operate under immense pressure, where staffing levels directly impact patient outcomes. SFIG provides robust staffing solutions for hospitals, delivering highly skilled RNs, RPNs, and PSWs ready to hit the ground running. From covering emergency room surges to filling specialized unit vacancies, we ensure your hospital maintains the highest standards of care."
            features={features}
            benefits={benefits}
            ctaTitle="Support Your Hospital Team"
            ctaText="Ensure you have the critical staff needed for safe, effective patient care."
            ctaButtonText="Request Hospital Staff"
            ctaButtonLink="/staffing"
        />
    )
}
