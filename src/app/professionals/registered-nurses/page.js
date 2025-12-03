'use client'

import React from 'react'
import ServicePage from '../../../components/ServicePage'
import { Stethoscope, Activity, TrendingUp, Award } from 'lucide-react'

export default function RegisteredNursesPage() {
    const features = [
        {
            title: "Diverse Opportunities",
            description: "Access roles in hospitals, long-term care, community health, and specialized clinics.",
            icon: <Stethoscope size={32} />
        },
        {
            title: "Leadership Roles",
            description: "Find positions that allow you to lead teams, manage care plans, and mentor others.",
            icon: <Award size={32} />
        },
        {
            title: "Specialty Areas",
            description: "Opportunities in ICU, ER, Pediatrics, Geriatrics, and more to match your expertise.",
            icon: <Activity size={32} />
        }
    ]

    const benefits = [
        "Top-Tier Compensation Packages",
        "Flexible Shifts (Days, Nights, Weekends)",
        "Career Advancement Support",
        "Access to Exclusive Job Postings",
        "Continuing Education Opportunities",
        "Supportive Recruitment Team"
    ]

    return (
        <ServicePage
            title="Registered Nurses (RN)"
            subtitle="Advance your nursing career with premier opportunities."
            heroImage="/images/healthcare_team_1764628084091.png"
            heroOverlay="green"
            introduction="As a Registered Nurse, you are the backbone of the healthcare system. SFIG connects you with employers who value your expertise and leadership. Whether you're looking for the fast pace of acute care or the relationship-building of long-term care, we have opportunities that align with your career goals and lifestyle."
            features={features}
            benefits={benefits}
            ctaTitle="Find Your Next RN Role"
            ctaText="Browse our current openings for Registered Nurses across Canada."
            ctaButtonText="View RN Jobs"
            ctaButtonLink="/careers"
        />
    )
}
