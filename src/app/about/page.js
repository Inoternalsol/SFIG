import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Heart, Users, Award, Target } from 'lucide-react'
import Card from '@/components/Card'
import Image from 'next/image'
import styles from './page.module.css'

export const metadata = {
    title: 'About Us - SFIG',
    description: 'Learn about SFIG - Strategic Facilitations International Group. Our mission, values, and team.',
}

export default function AboutPage() {
    const values = [
        {
            icon: <Heart size={32} />,
            title: 'Compassion',
            description: 'We treat every client and patient with empathy and respect.'
        },
        {
            icon: <Award size={32} />,
            title: 'Excellence',
            description: 'We maintain the highest standards in healthcare staffing and care.'
        },
        {
            icon: <Users size={32} />,
            title: 'Collaboration',
            description: 'We work together with families, institutions, and professionals.'
        },
        {
            icon: <Target size={32} />,
            title: 'Integrity',
            description: 'We operate with transparency, honesty, and accountability.'
        }
    ]

    const team = [
        {
            name: 'Dr. Sarah Mitchell',
            role: 'Chief Executive Officer',
            bio: '20+ years in healthcare administration and strategic planning.'
        },
        {
            name: 'Michael Chen',
            role: 'Director of Staffing',
            bio: 'Expert in healthcare recruitment with a focus on quality matching.'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Director of Home Care',
            bio: 'Passionate about delivering compassionate in-home care services.'
        },
        {
            name: 'James Thompson',
            role: 'Chief Operations Officer',
            bio: 'Ensures seamless operations and exceptional service delivery.'
        }
    ]

    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <div className="animate-fade-in">
                    <PageHero
                        title="About SFIG"
                        subtitle="Strategic Facilitations International Group - Bridging the gap between healthcare needs and solutions"
                        backgroundImage="/images/healthcare_team_1764628084091.png"
                    />
                </div>

                {/* Mission & Vision */}
                <section className="section">
                    <div className="container">
                        <div className={styles.missionVision}>
                            <div className={styles.missionBox}>
                                <h2>Our Mission</h2>
                                <p>
                                    To provide exceptional healthcare staffing solutions and compassionate home care services
                                    that empower institutions, support families, and enhance the lives of those we serve.
                                </p>
                            </div>
                            <div className={styles.visionBox}>
                                <h2>Our Vision</h2>
                                <p>
                                    To be the most trusted partner in healthcare, known for our unwavering commitment to
                                    quality, compassion, and innovation in both staffing and home care services.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Story */}
                <section className={`${styles.storySection} section`}>
                    <div className="container">
                        <h2 className="text-center">Our Story</h2>
                        <div className={styles.story}>
                            <p>
                                Founded in 2015, SFIG was born from a simple observation: healthcare institutions needed
                                reliable staffing solutions, and families needed compassionate home care services. We saw
                                an opportunity to bridge both needs with a single, trusted organization.
                            </p>
                            <p>
                                What started as a small team of healthcare professionals has grown into a comprehensive
                                healthcare facilitation group serving hospitals, care facilities, and families across the region.
                                Our dual focus on B2B staffing and B2C home care allows us to maintain the highest standards
                                while serving diverse needs.
                            </p>
                            <p>
                                Today, we&apos;re proud to have placed thousands of healthcare professionals, provided care to
                                hundreds of families, and maintained a 98% satisfaction rate across all our services. Our
                                success is built on one principle: putting people first.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="section bg-surface">
                    <div className="container">
                        <h2 className="text-center">Our Core Values</h2>
                        <div className={styles.valuesGrid}>
                            {values.map((value, index) => (
                                <Card key={index} hover className={styles.valueCard}>
                                    <div className={styles.valueIcon}>{value.icon}</div>
                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="section">
                    <div className="container">
                        <h2 className="text-center">Meet Our Leadership Team</h2>
                        <div className={styles.teamGrid}>
                            {team.map((member, index) => (
                                <Card key={index} className={styles.teamCard}>
                                    <div className={styles.teamPhoto}>
                                        <Image
                                            src={index === 0 ? '/images/nurse_professional_1764628119690.png' :
                                                index === 1 ? '/images/healthcare_team_1764628084091.png' :
                                                    index === 2 ? '/images/caregiver_with_senior_1764628068719.png' :
                                                        '/images/healthcare_team_1764628084091.png'}
                                            alt={member.name}
                                            width={300}
                                            height={300}
                                            className={styles.teamImage}
                                        />
                                    </div>
                                    <h3>{member.name}</h3>
                                    <p className={styles.teamRole}>{member.role}</p>
                                    <p className={styles.teamBio}>{member.bio}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className={`${styles.statsSection} section`}>
                    <div className="container">
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <div className={styles.statNumber}>5000+</div>
                                <div className={styles.statLabel}>Professionals Placed</div>
                            </div>
                            <div className={styles.stat}>
                                <div className={styles.statNumber}>500+</div>
                                <div className={styles.statLabel}>Families Served</div>
                            </div>
                            <div className={styles.stat}>
                                <div className={styles.statNumber}>98%</div>
                                <div className={styles.statLabel}>Satisfaction Rate</div>
                            </div>
                        </div>
                    </div>
                </section>
            </main >
            <Footer />
        </>
    )
}
