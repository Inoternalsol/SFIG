'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Heart, Home, Users, Clock, Shield, Star, AlertCircle, CheckCircle, Phone, ArrowRight } from 'lucide-react'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input, { Select } from '@/components/Input'
import { getErrorMessage } from '@/lib/validation'
import styles from './page.module.css'

export default function PrivateCarePage() {
    const [calculatorData, setCalculatorData] = useState({
        serviceType: '',
        hoursPerWeek: '',
        name: '',
        email: '',
        phone: ''
    })
    const [estimatedCost, setEstimatedCost] = useState(null)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const services = [
        {
            icon: <Heart size={48} />,
            title: 'Personal Care',
            description: 'Assistance with bathing, dressing, grooming, and mobility.',
            features: ['Bathing & Hygiene', 'Dressing Assistance', 'Mobility Support'],
            color: 'var(--color-apricot)'
        },
        {
            icon: <Home size={48} />,
            title: 'Homemaking',
            description: 'Light housekeeping, meal preparation, and errands.',
            features: ['Meal Preparation', 'Light Cleaning', 'Grocery Shopping'],
            color: 'var(--color-green)'
        },
        {
            icon: <Users size={48} />,
            title: 'Companionship',
            description: 'Social interaction, conversation, and activity engagement.',
            features: ['Conversation', 'Activities', 'Emotional Support'],
            color: 'var(--color-navy)'
        },
        {
            icon: <Clock size={48} />,
            title: 'Respite Care',
            description: 'Temporary relief for family caregivers.',
            features: ['Flexible Scheduling', 'Trained Caregivers', 'Peace of Mind'],
            color: 'var(--color-gold)'
        }
    ]

    const howItWorks = [
        {
            step: '1',
            title: 'Initial Consultation',
            description: 'We discuss your needs and preferences in a free consultation'
        },
        {
            step: '2',
            title: 'Care Plan Development',
            description: 'We create a personalized care plan tailored to your loved one'
        },
        {
            step: '3',
            title: 'Caregiver Matching',
            description: 'We match you with a qualified caregiver who fits your needs'
        },
        {
            step: '4',
            title: 'Ongoing Support',
            description: 'We provide continuous monitoring and support for peace of mind'
        }
    ]

    const trustIndicators = [
        { icon: <Shield size={32} />, text: 'Fully Insured & Bonded' },
        { icon: <CheckCircle size={32} />, text: 'Background Checked' },
        { icon: <Star size={32} />, text: 'Certified Professionals' },
        { icon: <Heart size={32} />, text: 'Compassionate Care' }
    ]

    const validateForm = () => {
        const newErrors = {}

        newErrors.serviceType = getErrorMessage('Service type', calculatorData.serviceType, { required: true })
        newErrors.hoursPerWeek = getErrorMessage('Hours per week', calculatorData.hoursPerWeek, {
            required: true,
            number: true,
            min: 1,
            max: 168
        })
        newErrors.name = getErrorMessage('Name', calculatorData.name, { required: true, minLength: 2 })
        newErrors.email = getErrorMessage('Email', calculatorData.email, { required: true, email: true })
        newErrors.phone = getErrorMessage('Phone', calculatorData.phone, { required: true, phone: true })

        Object.keys(newErrors).forEach(key => {
            if (!newErrors[key]) delete newErrors[key]
        })

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleCalculate = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        const rates = {
            'personal-care': 35,
            'homemaking': 28,
            'companionship': 25,
            'respite': 32
        }

        const hourlyRate = rates[calculatorData.serviceType] || 30
        const weeklyHours = parseInt(calculatorData.hoursPerWeek) || 0
        const monthlyCost = hourlyRate * weeklyHours * 4

        setEstimatedCost(monthlyCost)

        try {
            const response = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'cost_calculator',
                    ...calculatorData,
                    estimatedCost: monthlyCost
                })
            })

            if (response.ok) {
                setErrors({})
            } else {
                setErrors({ submit: 'Failed to save. Please try again.' })
            }
        } catch (error) {
            setErrors({ submit: 'Network error. Please check your connection.' })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <Header />
            <main>
                {/* Hero */}
                <PageHero
                    title="Private Home Care"
                    subtitle="Compassionate, professional care for your loved ones in the comfort of home"
                    backgroundImage="/images/caregiver_with_senior_1764628068719.png"
                    overlayColor="green"
                />

                {/* Trust Indicators */}
                <section className={styles.trustSection}>
                    <div className="container">
                        <div className={styles.trustGrid}>
                            {trustIndicators.map((item, index) => (
                                <div key={index} className={styles.trustItem}>
                                    <div className={styles.trustIcon}>{item.icon}</div>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="section">
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>Our Care Services</h2>
                            <p>Comprehensive support tailored to your loved one&apos;s unique needs</p>
                        </div>
                        <div className={styles.servicesGrid}>
                            {services.map((service, index) => (
                                <Card key={index} className={styles.serviceCard}>
                                    <div className={styles.serviceIconWrapper} style={{ backgroundColor: `${service.color}15` }}>
                                        <div className={styles.serviceIcon} style={{ color: service.color }}>
                                            {service.icon}
                                        </div>
                                    </div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <ul className={styles.featureList}>
                                        {service.features.map((feature, i) => (
                                            <li key={i}>
                                                <CheckCircle size={16} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="section bg-surface">
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>How It Works</h2>
                            <p>Getting started with SFIG home care is simple and straightforward</p>
                        </div>
                        <div className={styles.stepsGrid}>
                            {howItWorks.map((step, index) => (
                                <div key={index} className={styles.stepCard}>
                                    <div className={styles.stepNumber}>{step.step}</div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                    {index < howItWorks.length - 1 && (
                                        <div className={styles.stepArrow}>
                                            <ArrowRight size={24} />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Cost Calculator */}
                <section id="calculator" className={styles.calculatorSection}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>Cost Calculator</h2>
                            <p>Get an instant estimate for your care needs</p>
                        </div>

                        <Card className={styles.calculatorCard}>
                            <form onSubmit={handleCalculate} className={styles.calculatorForm} noValidate>
                                {errors.submit && (
                                    <div className={styles.errorAlert}>
                                        <AlertCircle size={20} />
                                        <span>{errors.submit}</span>
                                    </div>
                                )}

                                <div className={styles.formRow}>
                                    <Select
                                        label="Service Type"
                                        value={calculatorData.serviceType}
                                        onChange={(e) => setCalculatorData({ ...calculatorData, serviceType: e.target.value })}
                                        error={errors.serviceType}
                                    >
                                        <option value="">Select a service</option>
                                        <option value="personal-care">Personal Care ($35/hr)</option>
                                        <option value="homemaking">Homemaking ($28/hr)</option>
                                        <option value="companionship">Companionship ($25/hr)</option>
                                        <option value="respite">Respite Care ($32/hr)</option>
                                    </Select>

                                    <Input
                                        type="number"
                                        label="Hours Per Week"
                                        value={calculatorData.hoursPerWeek}
                                        onChange={(e) => setCalculatorData({ ...calculatorData, hoursPerWeek: e.target.value })}
                                        min="1"
                                        max="168"
                                        error={errors.hoursPerWeek}
                                    />
                                </div>

                                <div className={styles.formRow}>
                                    <Input
                                        label="Your Name"
                                        value={calculatorData.name}
                                        onChange={(e) => setCalculatorData({ ...calculatorData, name: e.target.value })}
                                        error={errors.name}
                                    />

                                    <Input
                                        type="email"
                                        label="Email"
                                        value={calculatorData.email}
                                        onChange={(e) => setCalculatorData({ ...calculatorData, email: e.target.value })}
                                        error={errors.email}
                                    />
                                </div>

                                <Input
                                    type="tel"
                                    label="Phone Number"
                                    value={calculatorData.phone}
                                    onChange={(e) => setCalculatorData({ ...calculatorData, phone: e.target.value })}
                                    error={errors.phone}
                                />

                                <Button type="submit" size="lg" className={styles.calculateBtn} disabled={isSubmitting}>
                                    {isSubmitting ? 'Calculating...' : 'Calculate Cost'}
                                </Button>

                                {estimatedCost !== null && (
                                    <div className={styles.result}>
                                        <h3>Estimated Monthly Cost</h3>
                                        <div className={styles.costAmount}>${estimatedCost.toLocaleString()}</div>
                                        <p>Based on {calculatorData.hoursPerWeek} hours per week</p>
                                        <Button variant="secondary" href="/contact">
                                            <Phone size={20} />
                                            Request Consultation
                                        </Button>
                                    </div>
                                )}
                            </form>
                        </Card>
                    </div>
                </section>

                {/* CTA Section */}
                <section className={styles.ctaSection}>
                    <div className="container">
                        <div className={styles.ctaContent}>
                            <h2>Ready to Provide the Best Care?</h2>
                            <p>Contact us today for a free consultation and learn how we can support your family</p>
                            <div className={styles.ctaButtons}>
                                <Button size="lg" href="/contact">
                                    <Phone size={20} />
                                    Contact Us Now
                                </Button>
                                <Button size="lg" variant="outline" href="/about" className={styles.outlineBtn}>
                                    Learn More About SFIG
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
