import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TourItinerary() {
  return (
    <section id="sample-tour" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent-bright/10 border border-accent-bright/20 px-4 py-2 rounded-full text-sm font-medium text-accent-bright mb-4">
              Sample Itinerary • June 15-21, 2025
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-balance mb-4">
              7-Day Golf & Tour Package
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Experience the perfect blend of championship golf and Georgian culture
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-accent-bright" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <span className="font-medium">15 Persons</span>
              </div>
              <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-accent-bright" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">7 Days / 6 Nights</span>
              </div>
              <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-lg shadow-sm">
                <svg className="w-5 h-5 text-accent-bright" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                <span className="font-medium">Premium Hotels</span>
              </div>
            </div>
          </div>

          <Card className="border-border/50 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Package Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Duration</p>
                  <p className="text-base">7 Days / 6 Nights</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Group Size</p>
                  <p className="text-base">15 persons (5 couples and 5 singles)</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Accommodation</p>
                  <p className="text-base">Premium hotels with breakfasts (various options available)</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Transportation</p>
                  <p className="text-base">Large coach bus for 15 persons with luggage</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="day-1" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 1: Arrival in Tbilisi
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-2 text-sm leading-relaxed">
                <ul className="space-y-2 list-disc list-inside">
                  <li>VIP Meet & Greet at Tbilisi International Airport</li>
                  <li>Private Transfer to Swissôtel Tbilisi</li>
                  <li>Check-in & Welcome Drinks</li>
                  <li>Leisure Time to Rest</li>
                  <li>Dinner at Halal Restaurant Ankara Style</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-2" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 2: Golf & Cultural Discovery
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-semibold mb-2">Men's Program (10 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Full-Day Golf Experience at Tbilisi Hills Golf Club</li>
                    <li>Private minibus at their disposal</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2">Women's Program (5 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Tbilisi City Tour including Narikala Fortress (cable car ride included)</li>
                    <li>Bridge of Peace</li>
                    <li>Holy Trinity Cathedral (Sameba)</li>
                    <li>Lunch in the Old Town</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-3" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 3: Golf, Shopping & Relaxation
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-semibold mb-2">Men's Program (10 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Another Day of Golf at Tbilisi Hills Golf Club</li>
                    <li>Private minibus at their disposal</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2">Women's Program (5 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Morning Shopping at Galleria Tbilisi & East Point Mall</li>
                    <li>Afternoon Visit to the Historic Tbilisi Sulphur Baths</li>
                    <li>Optional Traditional Scrub & Georgian Massage (must be pre-booked)</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-4" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 4: Scenic Mountain Excursion for All
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-2 text-sm leading-relaxed">
                <p className="font-semibold">Group Excursion (15 persons):</p>
                <ul className="space-y-1 list-disc list-inside ml-4">
                  <li>Mtskheta & Jvari Monastery - UNESCO World Heritage Sites</li>
                  <li>Lunch at one of the finest restaurants in Mtskheta</li>
                  <li>Optional Upgrade (+$30 per person): Kazbegi (Stepantsminda) & Gergeti Trinity Church by 4x4 Jeep</li>
                  <li>Traditional Dinner at Ethno Tsiskvili restaurant with authentic Georgian cuisine</li>
                  <li>Live Folk Music & Dance Show</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-5" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 5: Golf, Spa & Luxury Shopping
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-semibold mb-2">Men's Program (10 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Full-Day Golf at Tbilisi Hills Golf Club</li>
                    <li>Private minibus at their disposal</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2">Women's Program (5 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Morning Spa & Wellness at Sam Raan Spa (Luxury pool, multiple spa zones)</li>
                    <li>Afternoon Shopping with Personal Shopping Assistant</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-6" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 6: Trip to Ambassadori Kachreti
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-3 text-sm leading-relaxed">
                <p className="font-semibold">Group Trip by Bus (15 persons):</p>
                <div>
                  <p className="font-semibold mb-2 mt-2">Men's Program (10 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Full-Day at Ambassadori Kachreti 9-hole golf club</li>
                    <li>Lunch in the hotel for golf players</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold mb-2">Women's Program (5 persons):</p>
                  <ul className="space-y-1 list-disc list-inside ml-4">
                    <li>Visiting Bodbe monastery</li>
                    <li>Visiting Signagi with lunch in an authentic traditional restaurant</li>
                  </ul>
                </div>
                <p className="mt-2">19:00 return to Tbilisi and free evening</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-7" className="border rounded-lg px-6 bg-background">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Day 7: Departure
              </AccordionTrigger>
              <AccordionContent className="pt-4 space-y-2 text-sm leading-relaxed">
                <ul className="space-y-1 list-disc list-inside">
                  <li>Breakfast at Hotel</li>
                  <li>Check-out and Private Transfer to Airport</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Card className="mt-8 border-border/50 bg-accent-bright/5">
            <CardHeader>
              <CardTitle className="text-xl">Package Pricing Example</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-2">
                <p><span className="font-semibold">Swissôtel Tbilisi:</span> $1,105.00 per person in Double (or $2,210.00 per couple)</p>
                <p><span className="font-semibold">Swissôtel Tbilisi:</span> $1,530.00 for single occupancy</p>
                <p><span className="font-semibold">Daily fee at THGC per golfer:</span> $85.00 (Green fee)</p>
                <p><span className="font-semibold">Buggy daily fee at THGC:</span> $50.00</p>
              </div>
              <p className="text-xs text-muted-foreground italic pt-2 border-t">
                * This is a sample itinerary. All tours are customizable based on your preferences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
