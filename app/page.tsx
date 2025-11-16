import { Hero } from '@/components/hero'
import { GolfSites } from '@/components/golf-sites'
import { TourExperience } from '@/components/tour-experience'
import { WhatsIncluded } from '@/components/whats-included'
import { TourItinerary } from '@/components/tour-itinerary'
import { QuestionnaireForm } from '@/components/questionnaire-form'
import { ContactInfo } from '@/components/contact-info'

export default function Page() {
  return (
    <div className="min-h-screen">
      <Hero />
      <GolfSites />
      <TourExperience />
      <WhatsIncluded />
      <TourItinerary />
      <QuestionnaireForm />
      <ContactInfo />
    </div>
  )
}
