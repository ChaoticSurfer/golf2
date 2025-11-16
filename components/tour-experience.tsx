import { Card, CardContent } from '@/components/ui/card'

const experiences = [
  {
    name: 'Mount Kazbegi Trip',
    image: '/mount-kazbegi-gergeti-trinity-church-georgia-cauca.jpg',
    description: 'Spectacular overnight tour to the iconic Gergeti Trinity Church with breathtaking mountain views',
  },
  {
    name: 'Gudauri Ski Resort',
    image: '/gudauri-ski-resort-georgia-winter-mountain-skiing.jpg',
    description: 'Golf & Ski packages available January through April at one of the Caucasus finest ski resorts',
  },
  {
    name: 'Wine Tour in Kakheti',
    image: '/kakheti-wine-region-georgia-vineyard-traditional-c.jpg',
    description: 'Explore Georgia\'s ancient wine region with tastings at traditional wineries and cellar tours',
  },
]

export function TourExperience() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
            Golf & Tour Experience
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            We understand that not every moment of a golf holiday needs to revolve around golf. 
            Many of our itineraries include vineyard visits, skiing, cooking classes, and sightseeing, 
            allowing you to enjoy a full-bodied travel experience.
          </p>
        </div>
        
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6 mb-10 md:mb-12">
          {experiences.map((exp, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-[5/3] overflow-hidden bg-muted">
                <img
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-4 md:p-5">
                <h3 className="text-base md:text-lg font-semibold mb-2 leading-snug">{exp.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-3xl text-center px-4">
          <p className="text-sm md:text-base text-foreground leading-relaxed">
            Our tours are designed with friendliness and companionship in mind. You can choose the 
            number of days and particular golf courses you'd love to play. Want to include a luxury 
            journey through mountains Kazbegi, skiing in the fascinating ski resort of Gudauri, or a 
            spectacular wine tour in Kakheti region? <span className="font-semibold text-accent-bright">We'll make it happen.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
