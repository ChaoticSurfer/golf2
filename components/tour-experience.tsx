import { Card, CardContent } from '@/components/ui/card'

const experiences = [
  {
    name: 'Mount Kazbegi Trip',
    image: '/mount-kazbegi-gergeti-trinity-church-georgia-cauca.jpg',
    videoUrl: 'https://video.search.yahoo.com/search/video;_ylt=Awriik3nshRpNkI5.GP7w8QF;_ylu=c2VjA3NlYXJjaAR2dGlkAw--;_ylc=X1MDOTY3ODEzMDcEX3IDMgRmcgNtY2FmZWUEZnIyA3A6cyx2OnYsbTpzYixyZ246dG9wBGdwcmlkA2dzWXZLTHhKVG4uTVA2eDYwRS5HQUEEbl9yc2x0AzAEbl9zdWdnAzAEb3JpZ2luA3ZpZGVvLnNlYXJjaC55YWhvby5jb20EcG9zAzAEcHFzdHIDBHBxc3RybAMwBHFzdHJsAzEzBHF1ZXJ5A21vdW50JTIwa2F6YmVnaQR0X3N0bXADMTc2Mjk2NDUxOQ--?p=mount+kazbegi&ei=UTF-8&fr2=p%3As%2Cv%3Av%2Cm%3Asb%2Crgn%3Atop&fr=mcafee&type=E210US1377G91912#id=17&vid=b67d24ef95a3b096349ebbf7fb74b760&action=view',
    description: 'Spectacular overnight tour to the iconic Gergeti Trinity Church with breathtaking mountain views',
  },
  {
    name: 'Gudauri Ski Resort',
    image: '/gudauri-ski-resort-georgia-winter-mountain-skiing.jpg',
    videoUrl: 'https://video.search.yahoo.com/search/video;_ylt=AwrFagM9U_9oFTsqDTv7w8QF;_ylu=c2VjA3NlYXJjaAR2dGlkAw--;_ylc=X1MDOTY3ODEzMDcEX3IDMgRmcgNtY2FmZWUEZnIyA3A6cyx2OnYsbTpzYixyZ246dG9wBGdwcmlkA0Y2TUZnY0Y2VFdlYmhZT2hXY3N6Q0EEbl9yc2x0AzAEbl9zdWdnAzAEb3JpZ2luA3ZpZGVvLnNlYXJjaC55YWhvby5jb20EcG9zAzAEcHFzdHIDBHBxc3RybAMwBHFzdHJsAzE4BHF1ZXJ5A3NraWluZyUyMGluJTIwR29kZXJkemkEdF9zdG1wAzE3NjE1NjM3ODM-?p=skiing+in+Goderdzi&ei=UTF-8&fr2=p%3As%2Cv%3Av%2Cm%3Asb%2Crgn%3Atop&fr=mcafee&type=E210US1377G91912-E210US1377G91912#id=10&vid=6d3c1387e141d13c143c7fe59404fc4f&action=view',
    description: 'Golf & Ski packages available January through April at one of the Caucasus finest ski resorts',
  },
  {
    name: 'Wine Tour in Kakheti',
    image: '/kakheti-wine-region-georgia-vineyard-traditional-c.jpg',
    videoUrl: 'https://video.search.yahoo.com/search/video;_ylt=AwrFZ3ihVP9o0R0qwxP7w8QF;_ylu=c2VjA3NlYXJjaAR2dGlkAw--;_ylc=X1MDOTY3ODEzMDcEX3IDMgRmcgNtY2FmZWUEZnIyA3A6cyx2OnYsbTpzYixyZ246dG9wBGdwcmlkA3lZelFGMWlKUTZXSU9ES2FwcU1xc0EEbl9yc2x0AzAEbl9zdWdnAzAEb3JpZ2luA3ZpZGVvLnNlYXJjaC55YWhvby5jb20EcG9zAzAEcHFzdHIDBHBxc3RybAMwBHFzdHJsAzU1BHF1ZXJ5A0RheSUyMFRyaXAlMjB0byUyMEtha2hldGklMjBXaW5lJTIwUmVnaW9uJTIwSW5jbHVkaW5nJTIwV2luZSUyMFRhc3RpbmdzBHRfc3RtcAMxNzYxNTY1MTU1?p=Day+Trip+to+Kakheti+Wine+Region+Including+Wine+Tastings&ei=UTF-8&fr2=p%3As%2Cv%3Av%2Cm%3Asb%2Crgn%3Atop&fr=mcafee&type=E210US1377G91912-E210US1377G91912#id=2&vid=026a78dfcc3a993e0d8d9db7212c7079&action=view',
    description: 'Explore Georgia\'s ancient wine region with tastings at traditional wineries and cellar tours',
  },
]

export function TourExperience() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
            Beyond the Greens
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
            Golf is just the beginning. Combine your rounds with unforgettable cultural experiences, 
            mountain adventures, and world-class wine tastings in Georgia's ancient vineyards.
          </p>
          <p className="text-sm text-muted-foreground italic">
            Click on any photo to watch videos and hear from our guests
          </p>
        </div>
        
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6 mb-10 md:mb-12">
          {experiences.map((exp, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group">
              <a 
                href={exp.videoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block aspect-[5/3] overflow-hidden bg-muted relative"
              >
                <img
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.name}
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
              <CardContent className="p-4 md:p-5">
                <h3 className="text-base md:text-lg font-semibold mb-2 leading-snug">{exp.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="bg-gradient-to-br from-accent-bright/10 to-accent-bright/5 border border-accent-bright/20 rounded-2xl p-6 md:p-8 text-center shadow-lg">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Your Tour, Your Way</h3>
            <p className="text-sm md:text-base text-foreground leading-relaxed mb-4">
              Choose your golf courses, add mountain adventures in Kazbegi, skiing in Gudauri, 
              or wine tours in Kakheti. Every itinerary is customized to your group's preferences.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <span className="bg-background px-4 py-2 rounded-full font-medium shadow-sm">🏔️ Mountain Tours</span>
              <span className="bg-background px-4 py-2 rounded-full font-medium shadow-sm">⛷️ Ski Packages</span>
              <span className="bg-background px-4 py-2 rounded-full font-medium shadow-sm">🍷 Wine Tastings</span>
              <span className="bg-background px-4 py-2 rounded-full font-medium shadow-sm">🏛️ Cultural Sites</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
