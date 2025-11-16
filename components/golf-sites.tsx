import { Card, CardContent } from '@/components/ui/card'

const golfCourses = [
  {
    name: 'Tbilisi Hills Golf Club',
    image: '/modern-luxury-golf-course-tbilisi-hills-caucasus-m.jpg',
    videoUrl: 'https://video.search.yahoo.com/search/video;_ylt=AwrFFFlfoxRpv44ByYhXNyoA;_ylu=Y29sbwNiZjEEcG9zAzEEdnRpZAMEc2VjA3BpdnM-?p=tbilisi+hills+golf+club+reviews&fr2=piv-web&type=E210US1377G91912&fr=mcafee#id=4&vid=6d9a2b85211b83c3e7a215338d893c38&action=view',
    description: "Georgia's first 18-hole championship course, built to European standards and a member of the European Tour Destinations network. Designed by Lassi Pekka Tilander, it stretches over 6,200 metres with dramatic views of Tbilisi and the Caucasus Mountains. A modern facility offering full practice areas, pro services, and a restaurant with panoramic views - the benchmark of golf in the South Caucasus.",
    features: 'Full practice areas, pro services, and restaurant with panoramic views',
  },
  {
    name: 'Paragraph Golf & Spa Tabori',
    image: '/luxury-mountain-golf-resort-panoramic-views-pine-t.jpg',
    videoUrl: 'https://www.marriott.com/en-us/hotels/tbsap-paragraph-golf-and-spa-tabori-autograph-collection/photos/',
    description: 'Located on Mount Tabori above Tbilisi. This luxury resort redefines the urban escape with panoramic views, nature-infused design, and direct access to nature. The resort includes a 9-hole golf course designed by Golfplan, featuring dramatic elevation changes, undulating greens, mature pine trees, and stunning views over Tbilisi.',
    features: 'Nature-infused design, spa facilities, panoramic mountain views',
  },
  {
    name: 'Ambassador Kachreti Golf Club',
    image: '/golf-course-in-vineyard-kakheti-wine-region-georgi.jpg',
    videoUrl: 'https://www.facebook.com/Ambassadorikachreti/videos/517455225993289/',
    description: "Located in the heart of Georgia's wine region Kakheti, this 9-hole championship (2,796 yards (Par 36) according to GolfPass) course offers a relaxed, resort-style golf experience surrounded by vineyards and rolling hills. Facilities include a driving range, pro lessons, and a mini-golf course of 18 holes. Golf shop on-site. The club is part of the Ambassador Kachreti Resort and is ideal for both leisure players and professionals seeking a scenic challenge.",
    features: 'Driving range, pro lessons, 18-hole mini-golf, golf shop on-site',
  },
]

export function GolfSites() {
  return (
    <section id="golf-sites" className="py-12 md:py-20 bg-background scroll-mt-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-accent-bright/10 border border-accent-bright/20 px-4 py-2 rounded-full text-sm font-medium text-accent-bright mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            3 Championship Courses
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
            World-Class Golf in the Caucasus
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-2">
            Play on European Tour Destinations member courses with stunning mountain and vineyard views
          </p>
          <p className="text-sm text-muted-foreground italic">
            Click any course to watch videos and see photo galleries
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {golfCourses.map((course, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:border-accent-bright/50 hover:shadow-lg transition-all duration-300 group">
              <a 
                href={course.videoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block aspect-[3/2] overflow-hidden bg-muted relative"
              >
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                    <svg className="w-8 h-8 text-accent-bright" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </a>
              <CardContent className="p-5 md:p-6 space-y-3">
                <h3 className="text-lg md:text-xl font-semibold text-balance leading-snug">{course.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {course.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
