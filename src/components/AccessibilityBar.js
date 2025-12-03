'use client'

import { useState, useEffect } from 'react'
import { Type, Sun, Moon } from 'lucide-react'
import styles from './AccessibilityBar.module.css'

export default function AccessibilityBar() {
    const [mounted, setMounted] = useState(false)
    const [fontSize, setFontSize] = useState('normal')
    const [highContrast, setHighContrast] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!mounted) return
        // Apply font size
        document.documentElement.setAttribute('data-font-size', fontSize)
    }, [fontSize, mounted])

    useEffect(() => {
        if (!mounted) return
        // Apply high contrast
        if (highContrast) {
            document.documentElement.setAttribute('data-high-contrast', 'true')
        } else {
            document.documentElement.removeAttribute('data-high-contrast')
        }
    }, [highContrast, mounted])

    // Prevent hydration mismatch by not rendering until mounted
    if (!mounted) {
        return (
            <div className={styles.accessibilityBar}>
                <div className="container">
                    <div className={styles.controls}>
                        <span className={styles.label}>Accessibility:</span>
                        <div className={styles.buttonGroup}>
                            <button className={styles.button} disabled aria-label="Small font size">
                                <Type size={14} />A
                            </button>
                            <button className={`${styles.button} ${styles.active}`} disabled aria-label="Normal font size">
                                <Type size={16} />A
                            </button>
                            <button className={styles.button} disabled aria-label="Large font size">
                                <Type size={18} />A
                            </button>
                        </div>
                        <button className={styles.button} disabled aria-label="Toggle high contrast">
                            <Moon size={18} />High Contrast
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={styles.accessibilityBar}>
            <div className="container">
                <div className={styles.controls}>
                    <span className={styles.label}>Accessibility:</span>

                    {/* Font Size Controls */}
                    <div className={styles.buttonGroup}>
                        <button
                            className={`${styles.button} ${fontSize === 'small' ? styles.active : ''}`}
                            onClick={() => setFontSize('small')}
                            aria-label="Small font size"
                        >
                            <Type size={14} />
                            A
                        </button>
                        <button
                            className={`${styles.button} ${fontSize === 'normal' ? styles.active : ''}`}
                            onClick={() => setFontSize('normal')}
                            aria-label="Normal font size"
                        >
                            <Type size={16} />
                            A
                        </button>
                        <button
                            className={`${styles.button} ${fontSize === 'large' ? styles.active : ''}`}
                            onClick={() => setFontSize('large')}
                            aria-label="Large font size"
                        >
                            <Type size={18} />
                            A
                        </button>
                    </div>

                    {/* High Contrast Toggle */}
                    <button
                        className={`${styles.button} ${highContrast ? styles.active : ''}`}
                        onClick={() => setHighContrast(!highContrast)}
                        aria-label="Toggle high contrast"
                    >
                        {highContrast ? <Sun size={18} /> : <Moon size={18} />}
                        {highContrast ? 'Normal' : 'High Contrast'}
                    </button>
                </div>
            </div>
        </div>
    )
}
