'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Heart, Users, BookOpen, Smile } from 'lucide-react'

export default function RegisteredPracticalNursesPage() {
    const features = [
        {
            title: "Essential Care",
            description: "Play a vital role in patient recovery and daily well-being in various healthcare settings.",
            icon: <Heart size={32} />
        },
        {
            title: "Skill Development",
            description: "Opportunities to expand your clinical skills in wound care, medication administration, and more.",
            icon: <BookOpen size={32} />
        },
        {
            title: "Patient Connection",
            description: "Roles that allow you to build meaningful relationships with patients and residents.",
            icon: <Smile size={32} />
        }
    ]

    const benefits = [
        "Competitive Hourly Rates",
        "Work-Life Balance Options",
        "Variety of Practice Settings",
        "Mentorship Programs",
        "Quick Placement",
        "Dedicated Career Support"
    ]

    return (
        <ServicePage
            title="Registered Practical Nurses (RPN)"
            subtitle="Meaningful work, endless possibilities."
            heroImage="/images/caregiver_with_senior_1764628068719.png"
            heroOverlay="green"
            introduction="Registered Practical Nurses are essential to the delivery of compassionate, high-quality healthcare. SFIG partners with top facilities to offer RPNs rewarding positions where they can truly make a difference. We support your professional growth by connecting you with roles that challenge and inspire you."
            features={features}
            benefits={benefits}
            ctaTitle="Grow Your RPN Career"
            ctaText="Discover opportunities that match your skills and passion."
            ctaButtonText="View RPN Jobs"
            ctaButtonLink="/careers"
        />
    )
}
