import { Mail, Phone, MapPin } from 'lucide-react'

export function ContactInfo() {
  return (
    <footer className="py-12 md:py-16 bg-muted/50 border-t">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">GeoTour</h2>
            <p className="text-sm md:text-base text-muted-foreground">Your Gateway to Golf Adventures in Georgia</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 mb-6 md:mb-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-accent-bright/10 flex items-center justify-center ring-2 ring-accent-bright/20">
                <Phone className="h-5 w-5 text-accent-bright" />
              </div>
              <h3 className="font-semibold text-sm md:text-base">Phone</h3>
              <a href="tel:+995599156840" className="text-sm text-muted-foreground hover:text-accent-bright transition-colors">
                +995 599 156 840
              </a>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-accent-bright/10 flex items-center justify-center ring-2 ring-accent-bright/20">
                <Mail className="h-5 w-5 text-accent-bright" />
              </div>
              <h3 className="font-semibold text-sm md:text-base">Email</h3>
              <a href="mailto:info@geotour.ge" className="text-sm text-muted-foreground hover:text-accent-bright transition-colors break-all">
                info@geotour.ge
              </a>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-accent-bright/10 flex items-center justify-center ring-2 ring-accent-bright/20">
                <MapPin className="h-5 w-5 text-accent-bright" />
              </div>
              <h3 className="font-semibold text-sm md:text-base">Address</h3>
              <p className="text-sm text-muted-foreground">
                10 Gabashvili St<br />Tbilisi, Georgia, 0114
              </p>
            </div>
          </div>

          <div className="text-center pt-6 md:pt-8 border-t">
            <p className="text-xs md:text-sm text-muted-foreground">
              © {new Date().getFullYear()} GeoTour. All rights reserved. | <a href="http://www.geotour.ge" target="_blank" rel="noopener noreferrer" className="hover:text-accent-bright transition-colors">www.geotour.ge</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
