'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Eye, Handshake, Target, FileCheck } from 'lucide-react'

export default function ContractToHirePage() {
    const benefits = [
        "Reduce Hiring Risks",
        "Verify Clinical Skills in Practice",
        "Assess Team Compatibility",
        "No Upfront Commitment",
        "Streamlined Onboarding",
        "Cost-Effective Hiring Strategy"
    ]

    return (
        <ServicePage
            title="Contract-to-Hire Solutions"
            subtitle="Evaluate talent in action before making a long-term commitment."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="navy"
            introduction="Hiring is a significant investment, and resumes only tell half the story. Our Contract-to-Hire model allows you to bring a professional on board for a trial period. This 'try before you buy' approach ensures that the candidate is not only clinically competent but also thrives within your specific team dynamic before you offer permanent employment."
            features={[
                {
                    title: "Risk-Free Evaluation",
                    description: "Assess a candidate's skills, work ethic, and cultural fit in your actual work environment.",
                    icon: <Eye size={32} />
                },
                {
                    title: "Seamless Transition",
                    description: "Convert successful contract employees to permanent staff with zero disruption to care.",
                    icon: <Handshake size={32} />
                },
                {
                    title: "Performance-Based Hiring",
                    description: "Make hiring decisions based on demonstrated performance rather than just interviews.",
                    icon: <Target size={32} />
                }
            ]}
            benefits={benefits}
            ctaTitle="Start a Trial Period"
            ctaText="Find the perfect fit for your team with our contract-to-hire options."
            ctaButtonText="Discuss Contract-to-Hire"
            ctaButtonLink="/staffing"
        />
    )
}
