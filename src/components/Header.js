'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import Button from '@/components/Button'
import styles from './Header.module.css'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)

    return (
        <header className={styles.header}>
            <div className="container">
                <div className={styles.headerContent}>
                    {/* Logo */}
                    <Link href="/" className={styles.logo}>
                        <Image
                            src="/images/sfig-logo.jpg"
                            alt="SFIG - Strategic Care Solutions"
                            width={150}
                            height={50}
                            className={styles.logoImage}
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
                        <Link href="/" className={styles.navLink}>Home</Link>
                        <Link href="/about" className={styles.navLink}>About Us</Link>

                        {/* Services Dropdown */}
                        <div
                            className={styles.dropdown}
                            onMouseEnter={() => setServicesOpen(true)}
                            onMouseLeave={() => setServicesOpen(false)}
                        >
                            <span className={styles.navLink}>
                                Services <ChevronDown size={16} className={styles.chevron} />
                            </span>
                            <div className={`${styles.dropdownMenu} ${servicesOpen ? styles.dropdownOpen : ''}`}>
                                <div className={styles.dropdownGroup}>
                                    <span className={styles.dropdownHeader}>For Employers</span>
                                    <Link href="/employers">Staffing Solutions</Link>
                                    <Link href="/employers/permanent-talent">Permanent Talent</Link>
                                    <Link href="/employers/temporary-talent">Temporary Staffing</Link>
                                </div>
                                <div className={styles.dropdownGroup}>
                                    <span className={styles.dropdownHeader}>For Professionals</span>
                                    <Link href="/professionals">Career Hub</Link>
                                    <Link href="/professionals/registered-nurses">Registered Nurses</Link>
                                    <Link href="/professionals/personal-support-workers">PSWs</Link>
                                </div>
                                <div className={styles.dropdownGroup}>
                                    <span className={styles.dropdownHeader}>Private Care</span>
                                    <Link href="/private-care">Home Care Services</Link>
                                </div>
                            </div>
                        </div>

                        <Link href="/contact" className={styles.navLink}>Contact</Link>
                    </nav>

                    {/* CTA Button */}
                    <div className={styles.headerCta}>
                        <Button variant="primary" size="md" href="/contact">
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.mobileToggle}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    )
}
