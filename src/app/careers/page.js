'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { Briefcase, DollarSign, Calendar, MapPin, Heart, TrendingUp, Users, Award, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react'
import Card from '@/components/Card'
import Button from '@/components/Button'
import Input, { Textarea, Select } from '@/components/Input'
import { getErrorMessage } from '@/lib/validation'
import styles from './page.module.css'

export default function CareersPage() {
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const jobs = [
    {
      title: 'Registered Nurse (RN)',
      type: 'Full-Time / Part-Time',
      location: 'Multiple Locations',
      salary: '$65,000 - $85,000/year',
      department: 'Nursing'
    },
    {
      title: 'Personal Support Worker (PSW)',
      type: 'Full-Time / Part-Time',
      location: 'Home Care',
      salary: '$40,000 - $50,000/year',
      department: 'Personal Care'
    },
    {
      title: 'Registered Practical Nurse (RPN)',
      type: 'Full-Time',
      location: 'Hospital Settings',
      salary: '$55,000 - $70,000/year',
      department: 'Nursing'
    },
    {
      title: 'Licensed Practical Nurse (LPN)',
      type: 'Part-Time / Contract',
      location: 'Care Facilities',
      salary: '$50,000 - $65,000/year',
      department: 'Nursing'
    }
  ]

  const benefits = [
    {
      icon: <DollarSign size={32} />,
      title: 'Competitive Compensation',
      description: 'We offer above-market rates, shift premiums, and performance bonuses to reward your hard work.'
    },
    {
      icon: <Calendar size={32} />,
      title: 'Flexible Scheduling',
      description: 'Work-life balance is a priority. Choose shifts that fit your lifestyle and personal commitments.'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Career Advancement',
      description: 'Access ongoing training, mentorship programs, and opportunities for professional growth.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Comprehensive Benefits',
      description: 'Enjoy a full benefits package including health, dental, and wellness support for you and your family.'
    }
  ]

  const validateForm = () => {
    const newErrors = {}

    newErrors.name = getErrorMessage('Name', applicationData.name, { required: true, minLength: 2 })
    newErrors.email = getErrorMessage('Email', applicationData.email, { required: true, email: true })
    newErrors.phone = getErrorMessage('Phone', applicationData.phone, { required: true, phone: true })
    newErrors.position = getErrorMessage('Position', applicationData.position, { required: true })
    newErrors.experience = getErrorMessage('Experience', applicationData.experience, { required: true })

    if (applicationData.coverLetter && applicationData.coverLetter.trim().length > 0) {
      newErrors.coverLetter = getErrorMessage('Cover letter', applicationData.coverLetter, { minLength: 50 })
    }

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

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true)
      setApplicationData({
        name: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        coverLetter: ''
      })
      setErrors({})
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Hero */}
        <PageHero
          title="Build Your Career With SFIG"
          subtitle="Join a team that values compassion, excellence, and the people who make it all possible."
          backgroundImage="/images/nurse_professional_1764628119690.png"
          overlayColor="navy"
        />

        {/* Intro Section */}
        <section className={styles.introSection}>
          <div className="container">
            <div className={styles.introContent}>
              <h2>More Than Just a Job</h2>
              <p>
                At SFIG, we believe that happy, supported staff deliver the best care. That's why we invest in our team,
                providing the resources, flexibility, and respect you deserve. Whether you're just starting out or are a
                seasoned professional, you'll find a home here.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className={styles.benefitsSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2>Why Professionals Choose SFIG</h2>
              <p>We take care of you, so you can take care of others.</p>
            </div>
            <div className={styles.benefitsGrid}>
              {benefits.map((benefit, index) => (
                <div key={index} className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <section className={styles.jobsSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Current Opportunities</h2>
            <div className={styles.jobsGrid}>
              {jobs.map((job, index) => (
                <Card key={index} hover className={styles.jobCard}>
                  <div className={styles.jobHeader}>
                    <div className={styles.jobIconWrapper}>
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <span className={styles.departmentTag}>{job.department}</span>
                      <h3>{job.title}</h3>
                    </div>
                  </div>
                  <div className={styles.jobDetails}>
                    <div className={styles.jobDetail}>
                      <Users size={16} />
                      <span>{job.type}</span>
                    </div>
                    <div className={styles.jobDetail}>
                      <MapPin size={16} />
                      <span>{job.location}</span>
                    </div>
                    <div className={styles.jobDetail}>
                      <DollarSign size={16} />
                      <span>{job.salary}</span>
                    </div>
                  </div>
                  <Button variant="outline" href="#apply" className={styles.applyBtn}>
                    Apply Now <ArrowRight size={16} />
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Application Section */}
        <section id="apply" className={styles.applicationSection}>
          <div className="container">
            <div className={styles.applicationLayout}>
              {/* Left Column: Text */}
              <div className={styles.applicationInfo}>
                <h2>Ready to Make a Move?</h2>
                <p>
                  Take the next step in your healthcare career. Fill out the form to join our talent network,
                  and one of our recruitment specialists will reach out to discuss how you fit into the SFIG family.
                </p>
                <ul className={styles.applicationSteps}>
                  <li>
                    <CheckCircle size={20} />
                    <span>Submit your basic information</span>
                  </li>
                  <li>
                    <CheckCircle size={20} />
                    <span>Review with a recruiter</span>
                  </li>
                  <li>
                    <CheckCircle size={20} />
                    <span>Complete credential verification</span>
                  </li>
                  <li>
                    <CheckCircle size={20} />
                    <span>Start your first shift!</span>
                  </li>
                </ul>
              </div>

              {/* Right Column: Form */}
              <Card className={styles.applicationCard}>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className={styles.applicationForm} noValidate>
                    <h3 className={styles.formTitle}>Quick Application</h3>
                    {errors.submit && (
                      <div className={styles.errorAlert}>
                        <AlertCircle size={20} />
                        <span>{errors.submit}</span>
                      </div>
                    )}

                    <div className={styles.formRow}>
                      <Input
                        label="Full Name"
                        value={applicationData.name}
                        onChange={(e) => setApplicationData({ ...applicationData, name: e.target.value })}
                        error={errors.name}
                      />
                      <Input
                        type="email"
                        label="Email"
                        value={applicationData.email}
                        onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })}
                        error={errors.email}
                      />
                    </div>

                    <div className={styles.formRow}>
                      <Input
                        type="tel"
                        label="Phone Number"
                        value={applicationData.phone}
                        onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })}
                        error={errors.phone}
                      />
                      <Select
                        label="Position"
                        value={applicationData.position}
                        onChange={(e) => setApplicationData({ ...applicationData, position: e.target.value })}
                        error={errors.position}
                      >
                        <option value="">Select a position</option>
                        <option value="RN">Registered Nurse (RN)</option>
                        <option value="PSW">Personal Support Worker (PSW)</option>
                        <option value="RPN">Registered Practical Nurse (RPN)</option>
                        <option value="LPN">Licensed Practical Nurse (LPN)</option>
                      </Select>
                    </div>

                    <Select
                      label="Years of Experience"
                      value={applicationData.experience}
                      onChange={(e) => setApplicationData({ ...applicationData, experience: e.target.value })}
                      error={errors.experience}
                    >
                      <option value="">Select experience level</option>
                      <option value="0-2">0-2 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="6-10">6-10 years</option>
                      <option value="10+">10+ years</option>
                    </Select>

                    <Textarea
                      label="Cover Letter (Optional)"
                      value={applicationData.coverLetter}
                      onChange={(e) => setApplicationData({ ...applicationData, coverLetter: e.target.value })}
                      placeholder="Tell us a bit about yourself..."
                      error={errors.coverLetter}
                    />

                    <Button type="submit" size="lg" className={styles.submitBtn} disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : 'Submit Application'}
                    </Button>
                  </form>
                ) : (
                  <div className={styles.successMessage}>
                    <div className={styles.successIcon}>
                      <Award size={48} />
                    </div>
                    <h3>Application Received!</h3>
                    <p>Thank you for applying to SFIG. We'll be in touch shortly.</p>
                    <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another</Button>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
