import { Hero } from '@/components/hero'
import { DownloadLeaflet } from '@/components/download-leaflet'
import { GolfSites } from '@/components/golf-sites'
import { TourExperience } from '@/components/tour-experience'
import { WhatsIncluded } from '@/components/whats-included'
import { SkiGolfTour } from '@/components/ski-golf-tour'
import { QuestionnaireForm } from '@/components/questionnaire-form'
import { ContactInfo } from '@/components/contact-info'

export default function Page() {
  return (
    <div className="min-h-screen">
      <Hero />
      <DownloadLeaflet />
      <GolfSites />
      <TourExperience />
      <WhatsIncluded />
      <SkiGolfTour />
      <QuestionnaireForm />
      <ContactInfo />
    </div>
  )
}
