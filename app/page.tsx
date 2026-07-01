import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { CredibilityStrip } from '@/components/credibility-strip'
import { Story } from '@/components/story'
import { Offers } from '@/components/offers'
import { SpeakingTopics } from '@/components/speaking-topics'
import { Testimonials } from '@/components/testimonials'
import { Awards } from '@/components/awards'
import { EnquiryForm } from '@/components/enquiry-form'
import { SiteFooter } from '@/components/site-footer'
import { FloatingCta } from '@/components/floating-cta'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <CredibilityStrip />
        <Story />
        <Offers />
        <SpeakingTopics />
        <Testimonials />
        <Awards />
        <EnquiryForm />
      </main>
      <SiteFooter />
      <FloatingCta />
    </div>
  )
}
