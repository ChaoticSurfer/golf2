import { Button } from '@/components/ui/button'
import { Phone, Mail } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-hero text-hero-foreground">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Golfer_swing-9vliu9WRx0MNDDVtwqEccAGn2URMXX.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>
      
      {/* Quick Contact Bar */}
      <div className="absolute top-4 right-4 z-20 hidden md:flex gap-3">
        <a 
          href="tel:+995599156840" 
          className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-900 hover:bg-white transition-all shadow-lg hover:shadow-xl"
        >
          <Phone className="h-4 w-4 text-accent-bright" />
          <span>+995 599 156 840</span>
        </a>
        <a 
          href="mailto:info@geotour.ge" 
          className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-900 hover:bg-white transition-all shadow-lg hover:shadow-xl"
        >
          <Mail className="h-4 w-4 text-accent-bright" />
          <span>info@geotour.ge</span>
        </a>
      </div>
      
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-4xl space-y-6 md:space-y-8">
          <h1 className="text-4xl font-bold tracking-tight text-balance leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Golf Tour in Georgia by <span className="text-accent-bright">GeoTour</span>
          </h1>
          
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-hero sm:text-lg md:text-xl">
            We understand that for many travelers, golf is more than just a sport - it's a way to explore 
            the world, connect with like-minded people, and create lasting memories. We, at GeoTour offer 
            tailored experiences to match your playing style and personal taste. Tours cater for golf-loving 
            small or large groups. Every detail is managed - accommodation, transfers, tee times, equipment 
            handling, thus giving you the freedom to focus on the golf, and the getaway.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center sm:gap-4">
            <Button size="lg" className="bg-accent-bright text-accent-bright-foreground hover:bg-accent-bright/90 shadow-lg hover:shadow-xl transition-all min-h-[48px]">
              <a href="#questionnaire" className="w-full h-full flex items-center justify-center">Plan Your Tour</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm min-h-[48px]">
              <a href="#golf-sites" className="w-full h-full flex items-center justify-center">Explore Golf Courses</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
