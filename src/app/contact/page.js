'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Phone, Mail, MapPin, Clock, ChevronDown, Send, AlertCircle } from 'lucide-react'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input, { Textarea, Select } from '@/components/Input'
import { getErrorMessage } from '@/lib/validation'
import styles from './page.module.css'

// Dynamically import the map component (client-side only)
const ServiceMap = dynamic(() => import('@/components/ServiceMap'), {
    ssr: false,
    loading: () => (
        <div className={styles.mapPlaceholder}>
            <MapPin size={48} />
            <h3>Loading Map...</h3>
        </div>
    )
})

export default function ContactPage() {
    const [contactData, setContactData] = useState({
        name: '',
        email: '',
        phone: '',
        type: '',
        message: ''
    })
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [openFaq, setOpenFaq] = useState(null)

    const faqs = [
        {
            question: 'What areas do you serve?',
            answer: 'We provide services across the Greater Toronto Area and surrounding regions. Contact us to confirm coverage in your specific area.'
        },
        {
            question: 'How quickly can you fill a staffing request?',
            answer: 'For urgent requests, we can typically provide qualified staff within 2-4 hours. Standard requests are filled within 24-48 hours.'
        },
        {
            question: 'Are all caregivers background-checked?',
            answer: 'Yes, all our professionals undergo comprehensive background checks, credential verification, and ongoing training.'
        },
        {
            question: 'What are your rates for home care services?',
            answer: 'Rates vary by service type and hours needed. Use our Cost Calculator on the Private Care page for an instant estimate.'
        },
        {
            question: 'Do you offer 24/7 support?',
            answer: 'Yes, our staffing hotline is available 24/7 for urgent requests. Family support is available during business hours with emergency contact options.'
        }
    ]

    const validateForm = () => {
        const newErrors = {}

        newErrors.name = getErrorMessage('Name', contactData.name, { required: true, minLength: 2 })
        newErrors.email = getErrorMessage('Email', contactData.email, { required: true, email: true })
        newErrors.phone = getErrorMessage('Phone', contactData.phone, { required: true, phone: true })
        newErrors.type = getErrorMessage('Inquiry type', contactData.type, { required: true })
        newErrors.message = getErrorMessage('Message', contactData.message, { required: true, minLength: 10 })

        // Remove empty error messages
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
            const response = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'general',
                    ...contactData
                })
            })

            if (response.ok) {
                setSubmitted(true)
                setContactData({ name: '', email: '', phone: '', type: '', message: '' })
                setErrors({})
            } else {
                setErrors({ submit: 'Failed to send message. Please try again.' })
            }
        } catch (error) {
            setErrors({ submit: 'Network error. Please check your connection and try again.' })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <Header />
            <main>
                {/* Hero */}
                <div className="animate-fade-in">
                    <PageHero
                        title="Contact Us"
                        subtitle="We're here to help. Reach out anytime."
                        backgroundImage="/images/healthcare_team_1764628084091.png"
                    />
                </div>

                {/* Split Contact */}
                <section className="section">
                    <div className="container">
                        <div className={styles.contactSplit}>
                            {/* Family Support */}
                            <Card className={styles.contactCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.headerIcon} style={{ backgroundColor: 'rgba(243, 156, 107, 0.1)', color: 'var(--color-apricot)' }}>
                                        <Phone size={32} />
                                    </div>
                                    <h2>Family Support</h2>
                                    <p>For home care inquiries and support</p>
                                </div>

                                <div className={styles.contactInfo}>
                                    <div className={styles.infoItem}>
                                        <Phone size={20} />
                                        <div>
                                            <strong>Phone</strong>
                                            <a href="tel:+1234567890">+1 (234) 567-890</a>
                                        </div>
                                    </div>

                                    <div className={styles.infoItem}>
                                        <Mail size={20} />
                                        <div>
                                            <strong>Email</strong>
                                            <a href="mailto:families@sfig.com">families@sfig.com</a>
                                        </div>
                                    </div>

                                    <div className={styles.infoItem}>
                                        <Clock size={20} />
                                        <div>
                                            <strong>Hours</strong>
                                            <span>Mon-Fri: 8am - 6pm</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Staffing Hotline */}
                            <Card className={styles.contactCard}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.headerIcon} style={{ backgroundColor: 'rgba(44, 62, 80, 0.1)', color: 'var(--color-navy)' }}>
                                        <Phone size={32} />
                                    </div>
                                    <h2>24/7 Staffing Hotline</h2>
                                    <p>For urgent staffing needs</p>
                                    <div className={styles.urgentBadge}>URGENT DISPATCH</div>
                                </div>

                                <div className={styles.contactInfo}>
                                    <div className={styles.infoItem}>
                                        <Phone size={20} />
                                        <div>
                                            <strong>Hotline</strong>
                                            <a href="tel:+1234567899">+1 (234) 567-899</a>
                                        </div>
                                    </div>

                                    <div className={styles.infoItem}>
                                        <Mail size={20} />
                                        <div>
                                            <strong>Email</strong>
                                            <a href="mailto:staffing@sfig.com">staffing@sfig.com</a>
                                        </div>
                                    </div>

                                    <div className={styles.infoItem}>
                                        <Clock size={20} />
                                        <div>
                                            <strong>Availability</strong>
                                            <span>24/7/365</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Contact Form */}
                <section className="section bg-surface">
                    <div className="container">
                        <h2 className="text-center">Send Us a Message</h2>
                        <Card className={styles.formCard}>
                            {!submitted ? (
                                <form onSubmit={handleSubmit} className={styles.contactForm} noValidate>
                                    {errors.submit && (
                                        <div className={styles.errorAlert}>
                                            <AlertCircle size={20} />
                                            <span>{errors.submit}</span>
                                        </div>
                                    )}

                                    <div className={styles.formRow}>
                                        <Input
                                            label="Your Name"
                                            value={contactData.name}
                                            onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                                            error={errors.name}
                                        />
                                        <Input
                                            type="email"
                                            label="Email"
                                            value={contactData.email}
                                            onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                                            error={errors.email}
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <Input
                                            type="tel"
                                            label="Phone"
                                            value={contactData.phone}
                                            onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                                            error={errors.phone}
                                        />
                                        <Select
                                            label="Inquiry Type"
                                            value={contactData.type}
                                            onChange={(e) => setContactData({ ...contactData, type: e.target.value })}
                                            error={errors.type}
                                        >
                                            <option value="">Select type</option>
                                            <option value="home-care">Home Care</option>
                                            <option value="staffing">Healthcare Staffing</option>
                                            <option value="careers">Careers</option>
                                            <option value="other">Other</option>
                                        </Select>
                                    </div>

                                    <Textarea
                                        label="Message"
                                        value={contactData.message}
                                        onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                                        error={errors.message}
                                        placeholder="How can we help you?"
                                    />

                                    <Button type="submit" size="lg" className={styles.submitBtn} disabled={isSubmitting}>
                                        <Send size={20} />
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </form>
                            ) : (
                                <div className={styles.successMessage}>
                                    <Send size={64} />
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for contacting us. We&apos;ll get back to you within 24 hours.</p>
                                    <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
                                </div>
                            )}
                        </Card>
                    </div>
                </section>

                {/* FAQ */}
                <section className="section">
                    <div className="container">
                        <h2 className="text-center">Frequently Asked Questions</h2>
                        <div className={styles.faqContainer}>
                            {faqs.map((faq, index) => (
                                <div key={index} className={styles.faqItem}>
                                    <button
                                        className={`${styles.faqQuestion} ${openFaq === index ? styles.open : ''}`}
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    >
                                        <span>{faq.question}</span>
                                        <ChevronDown size={20} className={styles.chevron} />
                                    </button>
                                    {openFaq === index && (
                                        <div className={styles.faqAnswer}>
                                            <p>{faq.answer}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Map */}
                <section className={styles.mapSection}>
                    <div className="container">
                        <h2 className={styles.mapHeader}>Service Coverage Area</h2>
                        <p className={styles.mapDescription}>
                            We proudly serve the Greater Toronto Area and surrounding regions within a 50km radius.
                        </p>
                        <ServiceMap />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
