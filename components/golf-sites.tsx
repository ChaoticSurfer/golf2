import { Card, CardContent } from '@/components/ui/card'

const golfCourses = [
  {
    name: 'Tbilisi Hills Golf Club',
    image: '/modern-luxury-golf-course-tbilisi-hills-caucasus-m.jpg',
    description: "Georgia's first 18-hole championship course, built to European standards and a member of the European Tour Destinations network. Designed by Lassi Pekka Tilander, it stretches over 6,200 metres with dramatic views of Tbilisi and the Caucasus Mountains.",
    features: 'Full practice areas, pro services, and restaurant with panoramic views',
  },
  {
    name: 'Paragraph Golf & Spa Tabori',
    image: '/luxury-mountain-golf-resort-panoramic-views-pine-t.jpg',
    description: 'Located on Mount Tabori above Tbilisi, this luxury resort features a 9-hole golf course designed by Golfplan, with dramatic elevation changes, undulating greens, mature pine trees, and stunning views over Tbilisi.',
    features: 'Nature-infused design, spa facilities, panoramic mountain views',
  },
  {
    name: 'Ambassadori Kachreti Golf Club',
    image: '/golf-course-in-vineyard-kakheti-wine-region-georgi.jpg',
    description: "Located in the heart of Georgia's wine region Kakheti, this 9-hole championship course (2,796 yards, Par 36) offers a relaxed, resort-style golf experience surrounded by vineyards and rolling hills.",
    features: 'Driving range, pro lessons, 18-hole mini-golf, golf shop on-site',
  },
]

export function GolfSites() {
  return (
    <section id="golf-sites" className="py-12 md:py-20 bg-background scroll-mt-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
            Golf Sites in Georgia
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Play at championship courses with stunning Caucasus mountain backdrops
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {golfCourses.map((course, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:border-accent-bright/50 hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-5 md:p-6 space-y-3">
                <h3 className="text-lg md:text-xl font-semibold text-balance leading-snug">{course.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
                <p className="text-sm font-medium text-accent-bright pt-1">
                  {course.features}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
