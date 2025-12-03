'use client'

import { Quote, Star } from 'lucide-react'
import styles from './Testimonials.module.css'

export default function Testimonials() {
    const testimonials = [
        {
            quote: "SFIG provided exceptional care for my mother. The caregivers were professional, compassionate, and truly became part of our family.",
            author: "Sarah Johnson",
            role: "Family Member",
            rating: 5,
            initial: "SJ"
        },
        {
            quote: "As a healthcare facility manager, I rely on SFIG for quality staffing. They consistently deliver skilled professionals who integrate seamlessly with our team.",
            author: "Dr. Michael Chen",
            role: "Hospital Administrator",
            rating: 5,
            initial: "MC"
        },
        {
            quote: "Joining SFIG was the best career decision I've made. They value their staff and provide excellent support and opportunities for growth.",
            author: "Jennifer Martinez, RN",
            role: "Healthcare Professional",
            rating: 5,
            initial: "JM"
        }
    ]

    return (
        <section className={`${styles.testimonials} section`}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <h2 className="text-center">What Our Clients Say</h2>
                    <p className={styles.sectionSubtitle}>
                        Hear from families, facilities, and professionals we've served
                    </p>
                </div>

                <div className={styles.testimonialsGrid}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className={styles.testimonialCard}>
                            <div className={styles.quoteIcon}>
                                <Quote size={32} />
                            </div>
                            <div className={styles.rating}>
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className={styles.quote}>"{testimonial.quote}"</p>
                            <div className={styles.author}>
                                <div className={styles.authorAvatar}>
                                    {testimonial.initial}
                                </div>
                                <div>
                                    <p className={styles.authorName}>{testimonial.author}</p>
                                    <p className={styles.authorRole}>{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
