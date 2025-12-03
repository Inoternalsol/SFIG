'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Clock, Zap, Calendar, Users } from 'lucide-react'

export default function TemporaryTalentPage() {
    const features = [
        {
            title: "Rapid Deployment",
            description: "Access our pre-vetted pool of professionals ready to step in at a moment's notice.",
            icon: <Zap size={32} />
        },
        {
            title: "Flexible Durations",
            description: "Whether you need coverage for a single shift, a week, or several months, we have you covered.",
            icon: <Calendar size={32} />
        },
        {
            title: "Seamless Integration",
            description: "Our staff are experienced in adapting quickly to new environments and protocols.",
            icon: <Users size={32} />
        }
    ]

    const benefits = [
        "Maintain Continuity of Care",
        "Prevent Burnout in Permanent Staff",
        "Cover Leaves and Vacations",
        "Manage Seasonal Fluctuations",
        "Reduce Overtime Costs",
        "Zero Administrative Burden"
    ]

    return (
        <ServicePage
            title="Temporary Staffing Solutions"
            subtitle="Flexible, reliable coverage exactly when you need it."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="navy"
            introduction="Staff shortages can compromise patient care and burden your existing team. SFIG's temporary staffing solutions provide immediate relief. We supply qualified RNs, RPNs, and PSWs to cover sick calls, vacations, leaves of absence, and peak periods, ensuring your facility operates smoothly without interruption."
            features={features}
            benefits={benefits}
            ctaTitle="Need Staff Now?"
            ctaText="We have professionals ready to work. Call our 24/7 staffing line."
            ctaButtonText="Request Temporary Staff"
            ctaButtonLink="/staffing"
        />
    )
}
