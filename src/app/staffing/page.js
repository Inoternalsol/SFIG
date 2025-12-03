'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Users, Clock, Shield, Award, Zap, CheckCircle, AlertCircle, Phone, ArrowRight, TrendingUp } from 'lucide-react'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input, { Select } from '@/components/Input'
import { getErrorMessage } from '@/lib/validation'
import styles from './page.module.css'

export default function StaffingPage() {
    const [requestData, setRequestData] = useState({
        facilityName: '',
        contactName: '',
        email: '',
        phone: '',
        roleNeeded: '',
        shiftDate: '',
        shiftTime: '',
        urgent: false
    })
    const [submitted, setSubmitted] = useState(false)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const roles = [
        { title: 'Registered Nurse (RN)', status: 'Available Now', count: 45, color: 'var(--color-navy)' },
        { title: 'Registered Practical Nurse (RPN)', status: 'Available Now', count: 38, color: 'var(--color-green)' },
        { title: 'Personal Support Worker (PSW)', status: 'Available Now', count: 62, color: 'var(--color-apricot)' },
        { title: 'Licensed Practical Nurse (LPN)', status: 'Available Now', count: 28, color: 'var(--color-gold)' }
    ]

    const stats = [
        { number: '2-4', label: 'Hours Response Time', icon: <Clock size={32} /> },
        { number: '100%', label: 'Credentialed Staff', icon: <Shield size={32} /> },
        { number: '24/7', label: 'Availability', icon: <Zap size={32} /> },
        { number: '500+', label: 'Placements/Month', icon: <TrendingUp size={32} /> }
    ]

    const processSteps = [
        { step: '1', title: 'Submit Request', description: 'Fill out our quick staffing request form' },
        { step: '2', title: 'Rapid Matching', description: 'We match qualified professionals to your needs' },
        { step: '3', title: 'Verification', description: 'Credentials and availability confirmed' },
        { step: '4', title: 'Staff Deployed', description: 'Professional arrives ready to work' }
    ]

    const validateForm = () => {
        const newErrors = {}

        newErrors.facilityName = getErrorMessage('Facility name', requestData.facilityName, {
            required: true,
            minLength: 2
        })
        newErrors.contactName = getErrorMessage('Contact name', requestData.contactName, {
            required: true,
            minLength: 2
        })
        newErrors.email = getErrorMessage('Email', requestData.email, {
            required: true,
            email: true
        })
        newErrors.phone = getErrorMessage('Phone', requestData.phone, {
            required: true,
            phone: true
        })
        newErrors.roleNeeded = getErrorMessage('Role', requestData.roleNeeded, { required: true })
        newErrors.shiftDate = getErrorMessage('Shift date', requestData.shiftDate, { required: true })

        if (requestData.shiftDate) {
            const selectedDate = new Date(requestData.shiftDate)
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            if (selectedDate < today) {
                newErrors.shiftDate = 'Shift date cannot be in the past'
            }
        }

        newErrors.shiftTime = getErrorMessage('Shift time', requestData.shiftTime, { required: true })

        Object.keys(newErrors).forEach(key => {
            if (!newErrors[key]) delete newErrors[key]
        })

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        try {
            const response = await fetch('/api/staffing', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestData)
            })

            if (response.ok) {
                setSubmitted(true)
                setRequestData({
                    facilityName: '',
                    contactName: '',
                    email: '',
                    phone: '',
                    roleNeeded: '',
                    shiftDate: '',
                    shiftTime: '',
                    urgent: false
                })
                setErrors({})
            } else {
                setErrors({ submit: 'Failed to submit request. Please try again.' })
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
                    title="Healthcare Staffing Solutions"
                    subtitle="24/7 access to qualified healthcare professionals when you need them most"
                    backgroundImage="/images/healthcare_team_1764628084091.png"
                />

                {/* Stats Section */}
                <section className={styles.statsSection}>
                    <div className="container">
                        <div className={styles.statsGrid}>
                            {stats.map((stat, index) => (
                                <div key={index} className={styles.statCard}>
                                    <div className={styles.statIcon}>{stat.icon}</div>
                                    <div className={styles.statNumber}>{stat.number}</div>
                                    <div className={styles.statLabel}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Urgent Banner */}
                <section className={styles.urgentBanner}>
                    <div className="container">
                        <div className={styles.bannerContent}>
                            <div className={styles.bannerIcon}>
                                <Zap size={48} />
                            </div>
                            <div className={styles.bannerText}>
                                <h2>Need Staff Immediately?</h2>
                                <p>Call our 24/7 hotline for urgent placements within 2-4 hours</p>
                            </div>
                            <div className={styles.bannerActions}>
                                <Button size="lg" href="tel:+1234567899" className={styles.hotlineBtn}>
                                    <Phone size={24} />
                                    +1 (234) 567-899
                                </Button>
                                <Button size="lg" variant="outline" href="#request" className={styles.formBtn}>
                                    Request Online
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Available Roles */}
                <section className="section">
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>Available Professionals</h2>
                            <p>Qualified healthcare staff ready to fill your shifts</p>
                        </div>
                        <div className={styles.rolesGrid}>
                            {roles.map((role, index) => (
                                <Card key={index} className={styles.roleCard}>
                                    <div className={styles.roleIconWrapper} style={{ backgroundColor: `${role.color}15` }}>
                                        <Users size={40} style={{ color: role.color }} />
                                    </div>
                                    <h3>{role.title}</h3>
                                    <div className={styles.roleCount}>
                                        <span className={styles.count}>{role.count}</span>
                                        <span className={styles.countLabel}>Available Now</span>
                                    </div>
                                    <span className={styles.statusBadge}>{role.status}</span>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process Timeline */}
                <section className="section bg-surface">
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>How It Works</h2>
                            <p>Our streamlined process gets you staffed quickly</p>
                        </div>
                        <div className={styles.processGrid}>
                            {processSteps.map((step, index) => (
                                <div key={index} className={styles.processStep}>
                                    <div className={styles.stepNumber}>{step.step}</div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                    {index < processSteps.length - 1 && (
                                        <div className={styles.stepArrow}>
                                            <ArrowRight size={24} />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Staffing Request Form */}
                <section id="request" className={styles.formSection}>
                    <div className="container">
                        <div className={styles.sectionHeader}>
                            <h2>Submit Staffing Request</h2>
                            <p>Fill out the form below and we&apos;ll respond within 1 hour</p>
                        </div>

                        <Card className={styles.formCard}>
                            {!submitted ? (
                                <form onSubmit={handleSubmit} className={styles.staffingForm} noValidate>
                                    {errors.submit && (
                                        <div className={styles.errorAlert}>
                                            <AlertCircle size={20} />
                                            <span>{errors.submit}</span>
                                        </div>
                                    )}

                                    <div className={styles.formRow}>
                                        <Input
                                            label="Facility Name"
                                            value={requestData.facilityName}
                                            onChange={(e) => setRequestData({ ...requestData, facilityName: e.target.value })}
                                            error={errors.facilityName}
                                        />
                                        <Input
                                            label="Contact Name"
                                            value={requestData.contactName}
                                            onChange={(e) => setRequestData({ ...requestData, contactName: e.target.value })}
                                            error={errors.contactName}
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <Input
                                            type="email"
                                            label="Email"
                                            value={requestData.email}
                                            onChange={(e) => setRequestData({ ...requestData, email: e.target.value })}
                                            error={errors.email}
                                        />
                                        <Input
                                            type="tel"
                                            label="Phone"
                                            value={requestData.phone}
                                            onChange={(e) => setRequestData({ ...requestData, phone: e.target.value })}
                                            error={errors.phone}
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <Select
                                            label="Role Needed"
                                            value={requestData.roleNeeded}
                                            onChange={(e) => setRequestData({ ...requestData, roleNeeded: e.target.value })}
                                            error={errors.roleNeeded}
                                        >
                                            <option value="">Select a role</option>
                                            <option value="RN">Registered Nurse (RN)</option>
                                            <option value="RPN">Registered Practical Nurse (RPN)</option>
                                            <option value="PSW">Personal Support Worker (PSW)</option>
                                            <option value="LPN">Licensed Practical Nurse (LPN)</option>
                                        </Select>

                                        <Input
                                            type="date"
                                            label="Shift Date"
                                            value={requestData.shiftDate}
                                            onChange={(e) => setRequestData({ ...requestData, shiftDate: e.target.value })}
                                            error={errors.shiftDate}
                                        />
                                    </div>

                                    <Select
                                        label="Shift Time"
                                        value={requestData.shiftTime}
                                        onChange={(e) => setRequestData({ ...requestData, shiftTime: e.target.value })}
                                        error={errors.shiftTime}
                                    >
                                        <option value="">Select shift time</option>
                                        <option value="day">Day Shift (7am - 3pm)</option>
                                        <option value="evening">Evening Shift (3pm - 11pm)</option>
                                        <option value="night">Night Shift (11pm - 7am)</option>
                                    </Select>

                                    <label className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={requestData.urgent}
                                            onChange={(e) => setRequestData({ ...requestData, urgent: e.target.checked })}
                                        />
                                        <span>This is an urgent request (within 24 hours)</span>
                                    </label>

                                    <Button type="submit" size="lg" className={styles.submitBtn} disabled={isSubmitting}>
                                        {isSubmitting ? 'Submitting...' : 'Submit Request'}
                                    </Button>
                                </form>
                            ) : (
                                <div className={styles.successMessage}>
                                    <CheckCircle size={64} />
                                    <h3>Request Submitted!</h3>
                                    <p>Our team will contact you within 1 hour to confirm your staffing needs.</p>
                                    <Button onClick={() => setSubmitted(false)}>Submit Another Request</Button>
                                </div>
                            )}
                        </Card>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
