import { Card, CardContent } from '@/components/ui/card'
import { Download, FileText } from 'lucide-react'

export function DownloadLeaflet() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-accent-bright/5 to-accent-bright/10">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
              Download Our Brochures
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Get detailed information about our golf tours and packages
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-accent-bright/20 hover:border-accent-bright/40 transition-all hover:shadow-lg group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-bright/10 rounded-lg flex items-center justify-center group-hover:bg-accent-bright/20 transition-colors">
                    <FileText className="w-6 h-6 text-accent-bright" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-2">Golf & Tour E-Leaflet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Complete guide to our golf tours in Georgia with detailed itineraries and pricing
                    </p>
                    <a
                      href="/images/Golf & tour in Georgia e-leaflet (1).pdf"
                      download
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-bright hover:text-accent-bright/80 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent-bright/20 hover:border-accent-bright/40 transition-all hover:shadow-lg group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-bright/10 rounded-lg flex items-center justify-center group-hover:bg-accent-bright/20 transition-colors">
                    <FileText className="w-6 h-6 text-accent-bright" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-2">Golf Tour in Georgia 2026</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      8-day championship golf tour with mountain skiing (8 Days / 7 Nights)
                    </p>
                    <a
                      href="/images/SKI and GULF Tour in Georgia 2026_8_days.docx"
                      download
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent-bright hover:text-accent-bright/80 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download Document
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Need a custom package? <a href="#questionnaire" className="text-accent-bright hover:underline font-medium">Contact us</a> for a personalized quote
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
