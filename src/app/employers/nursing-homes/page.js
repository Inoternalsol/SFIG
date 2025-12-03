'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Heart, Users, Clock, Home } from 'lucide-react'

export default function NursingHomesPage() {
    const features = [
        {
            title: "Long-Term Care Focus",
            description: "Staff who understand the unique needs of residents in long-term care settings.",
            icon: <Heart size={32} />
        },
        {
            title: "Compassionate Care",
            description: "Professionals selected for their empathy, patience, and dedication to resident well-being.",
            icon: <Users size={32} />
        },
        {
            title: "Continuity of Care",
            description: "We prioritize consistent placements to build trust and familiarity with residents.",
            icon: <Clock size={32} />
        }
    ]

    const benefits = [
        "Enhance Resident Quality of Life",
        "Meet Ministry Staffing Requirements",
        "Reduce Staff Burnout and Turnover",
        "Specialized Dementia Care Support",
        "Reliable Coverage for All Shifts",
        "Improved Family Satisfaction"
    ]

    return (
        <ServicePage
            title="Nursing Home Staffing"
            subtitle="Compassionate professionals for long-term care facilities."
            heroImage="/images/caregiver_with_senior_1764628068719.png"
            heroOverlay="green"
            introduction="Nursing homes require a special breed of healthcare professional—one who combines clinical skill with deep compassion. SFIG specializes in staffing for long-term care, providing RNs, RPNs, and PSWs who are dedicated to enhancing the quality of life for residents. We help you maintain optimal staffing levels to ensure every resident receives the attention and care they deserve."
            features={features}
            benefits={benefits}
            ctaTitle="Enhance Resident Care"
            ctaText="Partner with us to provide the compassionate care your residents rely on."
            ctaButtonText="Request Nursing Home Staff"
            ctaButtonLink="/staffing"
        />
    )
}
