'use client'

import { useState } from 'react'
import { Mail, CheckCircle, AlertCircle } from 'lucide-react'
import styles from './Newsletter.module.css'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('idle') // idle, loading, success, error
    const [message, setMessage] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(email)) {
            setStatus('error')
            setMessage('Please enter a valid email address')
            return
        }

        setStatus('loading')

        try {
            // TODO: Replace with actual MailChimp API endpoint
            // For now, simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            // Simulated success
            setStatus('success')
            setMessage('Thank you for subscribing!')
            setEmail('')

            // Reset after 5 seconds
            setTimeout(() => {
                setStatus('idle')
                setMessage('')
            }, 5000)
        } catch (error) {
            setStatus('error')
            setMessage('Something went wrong. Please try again.')
        }
    }

    return (
        <section className={styles.newsletter}>
            <div className="container">
                <div className={styles.newsletterContent}>
                    <div className={styles.newsletterText}>
                        <h2>Stay Connected</h2>
                        <p>
                            Get the latest healthcare insights, career opportunities, and company news delivered to your inbox.
                        </p>
                    </div>

                    <div className={styles.newsletterForm}>
                        {status === 'success' ? (
                            <div className={styles.successMessage}>
                                <CheckCircle size={24} />
                                <span>{message}</span>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className={styles.inputGroup}>
                                    <Mail className={styles.inputIcon} size={20} />
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={status === 'loading'}
                                        className={styles.emailInput}
                                    />
                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className={styles.submitButton}
                                    >
                                        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                                    </button>
                                </div>
                                {status === 'error' && (
                                    <div className={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{message}</span>
                                    </div>
                                )}
                            </form>
                        )}
                        <p className={styles.privacyNote}>
                            We respect your privacy. Unsubscribe at any time.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
