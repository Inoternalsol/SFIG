import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import Services from '@/components/home/Services'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import Newsletter from '@/components/home/Newsletter'
import CTASection from '@/components/home/CTASection'

export const metadata = {
  title: 'SFIG - Strategic Facilitations International Group | Healthcare Staffing & Home Care',
  description: 'Leading healthcare staffing agency and private home care provider in Toronto. We connect hospitals with top talent and families with compassionate caregivers.',
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="animate-fade-in">
          <Hero />
        </div>
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <CTASection />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
