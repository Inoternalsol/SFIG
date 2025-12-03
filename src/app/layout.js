import { Poppins, Lato } from 'next/font/google'
import './globals.css'
import AccessibilityBar from '@/components/AccessibilityBar'
import ScrollToTop from '@/components/ScrollToTop'

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  title: 'SFIG - Strategic Care Solutions',
  description: 'Professional healthcare staffing and compassionate home care services. Empowering hospitals, supporting families.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${lato.variable}`} suppressHydrationWarning>
        <AccessibilityBar />
        <ScrollToTop />
        {children}
      </body>
    </html>
  )
}
