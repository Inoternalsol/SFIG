'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Search, UserCheck, ShieldCheck, Handshake } from 'lucide-react'

export default function PermanentTalentPage() {
    const features = [
        {
            title: "Comprehensive Screening",
            description: "We go beyond resumes with deep background checks, reference verification, and skills assessments.",
            icon: <Search size={32} />
        },
        {
            title: "Cultural Fit Assessment",
            description: "We ensure candidates align with your facility's values and team dynamic for long-term success.",
            icon: <UserCheck size={32} />
        },
        {
            title: "Licensing Verification",
            description: "Strict verification of all credentials and licenses with relevant regulatory bodies.",
            icon: <ShieldCheck size={32} />
        }
    ]

    const benefits = [
        "Significantly Reduce Staff Turnover",
        "Save Valuable Management Time",
        "Access to Passive Candidate Networks",
        "Replacement Guarantee Period",
        "Streamlined Interview Process",
        "Market Salary Insights"
    ]

    return (
        <ServicePage
            title="Permanent Talent Solutions"
            subtitle="Building your long-term team with dedicated professionals."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="navy"
            introduction="Finding the right permanent staff is crucial for the stability of your facility and the quality of care you provide. SFIG specializes in permanent placement for RNs, RPNs, and PSWs. We handle the entire recruitment lifecycle—from sourcing to onboarding—connecting you with candidates who are not just qualified, but are the perfect fit for your organization."
            features={features}
            benefits={benefits}
            ctaTitle="Start Your Search Today"
            ctaText="Tell us about your ideal candidate, and we'll find them."
            ctaButtonText="Hire Permanent Staff"
            ctaButtonLink="/staffing"
        />
    )
}
