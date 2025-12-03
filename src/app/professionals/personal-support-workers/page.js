'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { User, HandHeart, Sun, Home } from 'lucide-react'

export default function PersonalSupportWorkersPage() {
    const features = [
        {
            title: "Direct Impact",
            description: "Make a tangible difference in the daily lives of seniors and patients.",
            icon: <HandHeart size={32} />
        },
        {
            title: "Diverse Settings",
            description: "Work in long-term care, retirement homes, hospitals, or private home care.",
            icon: <Home size={32} />
        },
        {
            title: "Emotional Support",
            description: "Provide companionship and emotional comfort to those who need it most.",
            icon: <Sun size={32} />
        }
    ]

    const benefits = [
        "Rewarding Work Environment",
        "Flexible Scheduling",
        "Immediate Start Opportunities",
        "Training and Orientation",
        "Competitive Pay",
        "Supportive Team Culture"
    ]

    return (
        <ServicePage
            title="Personal Support Workers (PSW)"
            subtitle="The heart of healthcare, delivering compassionate daily care."
            heroImage="/images/caregiver_with_senior_1764628068719.png"
            heroOverlay="green"
            introduction="Personal Support Workers are the heart and hands of healthcare. Your dedication to helping others with dignity and respect is invaluable. SFIG connects qualified PSWs with employers who appreciate your hard work. Whether you prefer the community feel of a retirement home or the one-on-one focus of home care, we have the right role for you."
            features={features}
            benefits={benefits}
            ctaTitle="Start Making a Difference"
            ctaText="Join our network of compassionate PSWs today."
            ctaButtonText="View PSW Jobs"
            ctaButtonLink="/careers"
        />
    )
}
