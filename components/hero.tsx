import { Download, Phone, Mail } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero text-hero-foreground">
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
      <div className="absolute top-6 right-6 z-20 hidden md:flex gap-3">
        <a 
          href="tel:+995599156840" 
          className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-full text-sm font-medium text-gray-900 hover:bg-white transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          <Phone className="h-4 w-4 text-accent-bright" />
          <span>+995 599 156 840</span>
        </a>
        <a 
          href="mailto:info@geotour.ge" 
          className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-full text-sm font-medium text-gray-900 hover:bg-white transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          <Mail className="h-4 w-4 text-accent-bright" />
          <span>info@geotour.ge</span>
        </a>
      </div>
      
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-4xl space-y-8 md:space-y-10">
          <h1 className="text-4xl font-bold tracking-tight text-balance leading-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
            Golf Tour in Georgia by <span className="text-accent-bright">GeoTour</span>
          </h1>
          
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-hero sm:text-lg md:text-xl animate-fade-in-delay">
            We understand that for many travelers, golf is more than just a sport - it's a way to explore 
            the world, connect with like-minded people, and create lasting memories. We, at GeoTour offer 
            tailored experiences to match your playing style and personal taste.
          </p>

          <div className="pt-4 animate-fade-in-delay-2">
            <a 
              href="/Golf-Tour-Georgia-Leaflet.pdf" 
              download="Golf-Tour-Georgia-GeoTour.pdf"
              className="inline-flex items-center gap-3 bg-accent-bright text-accent-bright-foreground hover:bg-accent-bright/90 shadow-2xl hover:shadow-accent-bright/25 transition-all duration-300 px-8 py-5 rounded-xl text-lg font-semibold hover:scale-105 hover:-translate-y-1"
            >
              <Download className="h-6 w-6" />
              Download Tour Brochure
            </a>
          </div>
          
          <p className="text-sm text-muted-hero/70 animate-fade-in-delay-3">
            Complete details on golf courses, packages, and itineraries
          </p>
        </div>
      </div>
      
      {/* Mobile Contact Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-20 md:hidden bg-black/50 backdrop-blur-sm border-t border-white/10">
        <div className="flex justify-center gap-4 py-4 px-4">
          <a 
            href="tel:+995599156840" 
            className="flex items-center gap-2 bg-white/90 px-4 py-2.5 rounded-full text-sm font-medium text-gray-900"
          >
            <Phone className="h-4 w-4 text-accent-bright" />
            <span>Call Us</span>
          </a>
          <a 
            href="mailto:info@geotour.ge" 
            className="flex items-center gap-2 bg-white/90 px-4 py-2.5 rounded-full text-sm font-medium text-gray-900"
          >
            <Mail className="h-4 w-4 text-accent-bright" />
            <span>Email Us</span>
          </a>
        </div>
      </div>
    </section>
  )
}
