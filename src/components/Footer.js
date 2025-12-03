import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerGrid}>
                    {/* Column 1: Logo & About */}
                    <div className={styles.footerColumn}>
                        <div className={styles.footerLogo}>
                            <Image
                                src="/images/sfig-logo.jpg"
                                alt="SFIG - Strategic Care Solutions"
                                width={120}
                                height={40}
                                className={styles.logoImage}
                            />
                        </div>
                        <p className={styles.footerDescription}>
                            Empowering hospitals, supporting families, and building careers in healthcare.
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Column 2: For Employers */}
                    <div className={styles.footerColumn}>
                        <h4 className={styles.footerHeading}>For Employers</h4>
                        <ul className={styles.footerLinks}>
                            <li><Link href="/employers">Staffing Solutions</Link></li>
                            <li><Link href="/employers/permanent-talent">Permanent Talent</Link></li>
                            <li><Link href="/employers/temporary-talent">Temporary Staffing</Link></li>
                            <li><Link href="/employers/hospital-staffing">Hospital Staffing</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: For Professionals */}
                    <div className={styles.footerColumn}>
                        <h4 className={styles.footerHeading}>For Professionals</h4>
                        <ul className={styles.footerLinks}>
                            <li><Link href="/professionals">Career Hub</Link></li>
                            <li><Link href="/professionals/registered-nurses">Registered Nurses</Link></li>
                            <li><Link href="/professionals/personal-support-workers">PSWs</Link></li>
                            <li><Link href="/careers">View All Jobs</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div className={styles.footerColumn}>
                        <h4 className={styles.footerHeading}>Contact Us</h4>
                        <ul className={styles.footerContact}>
                            <li>
                                <Phone size={18} />
                                <span>(123) 456-7890</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>info@sfig.ca</span>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <span>Toronto, ON</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} SFIG. All rights reserved.</p>
                    <div className={styles.footerLegal}>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
