'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Sun, Smile, Users, Coffee } from 'lucide-react'

export default function RetirementHomesPage() {
    const features = [
        {
            title: "Lifestyle-Focused Care",
            description: "Staff who support not just health, but the active and social lifestyles of residents.",
            icon: <Sun size={32} />
        },
        {
            title: "Supportive Assistance",
            description: "Helping with daily activities while promoting independence and dignity.",
            icon: <Smile size={32} />
        },
        {
            title: "Senior-Friendly Staff",
            description: "Professionals experienced in communicating and connecting with seniors.",
            icon: <Users size={32} />
        }
    ]

    const benefits = [
        "Create a Welcoming Community",
        "Flexible Support as Needs Change",
        "Peace of Mind for Families",
        "Engaging and Friendly Staff",
        "Reliable 24/7 Assistance",
        "Enhanced Resident Satisfaction"
    ]

    return (
        <ServicePage
            title="Retirement Home Staffing"
            subtitle="Supporting independence and well-being in retirement communities."
            heroImage="/images/caregiver_with_senior_1764628068719.png"
            heroOverlay="green"
            introduction="Retirement homes are vibrant communities where residents seek independence with a safety net of support. SFIG provides staffing solutions that respect this balance. Our PSWs and nurses are trained to offer supportive care that empowers residents, assisting with daily living while encouraging an active, fulfilling lifestyle."
            features={features}
            benefits={benefits}
            ctaTitle="Support Your Community"
            ctaText="Find staff who enrich the lives of your residents every day."
            ctaButtonText="Request Retirement Staff"
            ctaButtonLink="/staffing"
        />
    )
}
