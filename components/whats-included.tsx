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
              All-Inclusive Golf Packages
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              No hidden fees. No surprises. Everything you need for an unforgettable golf experience in Georgia.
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

              <Card className="border-accent-bright/30 bg-gradient-to-br from-accent-bright/10 to-accent-bright/5 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl flex items-center gap-2">
                    <svg className="w-6 h-6 text-accent-bright" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                    Package Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed mb-4">
                    All Golf & Tour packages (3-5-7 days) are fully customizable based on your preferences.
                  </p>
                  <div className="bg-background/90 p-5 md:p-6 rounded-xl shadow-lg border border-accent-bright/20">
                    <p className="text-sm text-muted-foreground mb-2">Tours starting from</p>
                    <p className="text-3xl md:text-4xl font-bold text-accent-bright mb-2">
                      $685
                    </p>
                    <p className="text-xs text-muted-foreground mb-4">per person (minimum group of 6)</p>
                    <div className="pt-4 border-t border-border/50 space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-accent-bright flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Flexible payment options</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-accent-bright flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Group discounts available</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-accent-bright flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Free quote within 24 hours</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8">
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

            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">Optional Add-Ons</CardTitle>
                <p className="text-sm text-muted-foreground">Enhance your experience with these extras</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-start p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Kazbegi Mountain Tour Upgrade</p>
                      <p className="text-xs text-muted-foreground">4x4 Jeep to Gergeti Trinity Church</p>
                    </div>
                    <span className="font-bold text-accent-bright whitespace-nowrap ml-3">+$30</span>
                  </div>
                  <div className="flex justify-between items-start p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Traditional Sulphur Bath Experience</p>
                      <p className="text-xs text-muted-foreground">Scrub & massage at Orbelianovskaya Bath (2 persons, 1 hour)</p>
                    </div>
                    <span className="font-bold text-accent-bright whitespace-nowrap ml-3">$90</span>
                  </div>
                  <div className="flex justify-between items-start p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Luxury Spa at Sam Raan</p>
                      <p className="text-xs text-muted-foreground">1-hour massage + pool & spa access</p>
                    </div>
                    <span className="font-bold text-accent-bright whitespace-nowrap ml-3">$110</span>
                  </div>
                  <div className="flex justify-between items-start p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Ambassadori Kachreti Golf (9 holes)</p>
                      <p className="text-xs text-muted-foreground">Green fee + shared buggy</p>
                    </div>
                    <span className="font-bold text-accent-bright whitespace-nowrap ml-3">$55</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic mt-4 pt-4 border-t">
                  * Average meal costs at Tbilisi Hills Golf Club: $30-35 per person (paid individually)
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
