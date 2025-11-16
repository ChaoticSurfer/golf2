import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const inclusions = [
  'Premium or boutique hotel accommodation with breakfast',
  'Selected group dinners',
  'Green fees and pre-booked tee times',
  'Ground transport, airport transfers and luggage handling',
  'Golf clinics, coaching, or social play formats',
  'Day or overnight trip to Kakheti wine region including wine tastings',
  'Caucasus Mountains overnight tour in Kazbegi',
  'Golf & Ski Packages in Gudauri, Bakuriani or Goderdzi ski resorts (January - April)',
]

const golfFees = [
  { course: 'Tbilisi Hills Golf Club', greenFee: '$85', buggy: '$50' },
  { course: 'Paragraph Tabori Golf & Spa', greenFee: '$125-160', buggy: 'Included' },
  { course: 'Ambassadori Kachreti Golf Club', greenFee: '$40', buggy: '$15' },
]

const hotelOptions = [
  { category: 'Q1', hotels: 'Rustaveli Palace Tbilisi Center & Gudauri Inn 3★' },
  { category: 'Q2', hotels: 'Hilton Garden Inn or Holiday Inn Tbilisi & Marco Polo Gudauri 4★ Premium' },
  { category: 'Q3', hotels: 'Swissôtel or Radisson Blu Iveria Tbilisi 5★ & Gudauri Lodge 5★' },
  { category: 'Q4', hotels: 'Hilton Garden Inn or Holiday Inn Tbilisi & Ambassadori Kachreti 4★' },
  { category: 'Q5', hotels: 'Swissôtel or Radisson Blu Iveria Tbilisi 5★ & Ambasadori Goderdzi 4★' },
  { category: 'Q6', hotels: 'Swissôtel or Radisson Blu Iveria Tbilisi 5★ & Rooms Hotel Kazbegi 5★' },
]

export function WhatsIncluded() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
              What's Included?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We're upfront about what's included so there are no surprises. Our goal is to make 
              every element of your travel experience enjoyable, convenient, and memorable.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 mb-8 md:mb-12">
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">All-Inclusive Packages May Include</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {inclusions.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent-bright flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-muted-foreground italic">
                  * Golf courses in Georgia open all year long
                </p>
              </CardContent>
            </Card>

            <div className="space-y-6 lg:space-y-8">
              <Card className="border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">Golf Fees (USD p/p)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {golfFees.map((fee, index) => (
                      <div key={index} className="border-b border-border/50 pb-4 last:border-0 last:pb-0">
                        <h4 className="font-semibold mb-2 text-sm md:text-base">{fee.course}</h4>
                        <div className="flex flex-wrap gap-3 md:gap-4 text-sm">
                          <span>Green fee: <span className="font-medium text-accent-bright">{fee.greenFee}</span></span>
                          <span>Buggy: <span className="font-medium text-accent-bright">{fee.buggy}</span></span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-accent-bright/5 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">Package Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed mb-4">
                    All Golf & Tour packages (3-5-7 days) are tailor-made based on your desires.
                  </p>
                  <div className="bg-background/80 p-4 md:p-5 rounded-lg shadow-inner">
                    <p className="text-lg md:text-xl font-semibold mb-1">
                      Starting from <span className="text-2xl md:text-3xl text-accent-bright">$685</span>
                    </p>
                    <p className="text-xs text-muted-foreground">per person (minimum group of 6)</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">Partnering Hotels</CardTitle>
              <p className="text-sm text-muted-foreground">Special rates available - or choose your own alternatives</p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {hotelOptions.map((option, index) => (
                  <div key={index} className="flex gap-2 md:gap-3 text-xs md:text-sm p-3 md:p-4 rounded-lg bg-muted/30">
                    <span className="font-bold text-accent-bright flex-shrink-0">{option.category}</span>
                    <span className="text-muted-foreground flex-shrink-0">—</span>
                    <span className="leading-relaxed">{option.hotels}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
