'use client'

import { CheckCircle, Shield, Mail } from 'lucide-react'
import styles from './ProcessFlow.module.css'

export default function ProcessFlow() {
    const steps = [
        {
            icon: <CheckCircle size={32} />,
            title: 'Inquiry',
            description: 'Share your needs'
        },
        {
            icon: <Shield size={32} />,
            title: 'Meet',
            description: 'Connect with professionals'
        },
        {
            icon: <Mail size={32} />,
            title: 'Contact',
            description: 'Start your journey'
        }
    ]

    return (
        <section className={`${styles.processFlow} section`}>
            <div className="container">
                <h2 className="text-center">How It Works</h2>
                <p className={styles.subtitle}>
                    Three simple steps to get started
                </p>

                <div className={styles.stepsContainer}>
                    {steps.map((step, index) => (
                        <div key={index} className={styles.stepWrapper}>
                            <div className={styles.step}>
                                <div className={styles.stepIcon}>
                                    {step.icon}
                                </div>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <p className={styles.stepDescription}>{step.description}</p>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={styles.arrow}>→</div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
