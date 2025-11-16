'use client'

import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageModal } from '@/components/image-modal'
import { ClickableImage } from '@/components/clickable-image'

export function SkiGolfTour() {
  const [modalOpen, setModalOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState({ src: '', alt: '' })
  const [allImages, setAllImages] = useState<Array<{ src: string; alt: string }>>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  const openImageModal = (src: string, alt: string, imageGroup?: Array<{ src: string; alt: string }>, index?: number) => {
    setCurrentImage({ src, alt })
    if (imageGroup) {
      setAllImages(imageGroup)
      setCurrentIndex(index || 0)
    } else {
      setAllImages([{ src, alt }])
      setCurrentIndex(0)
    }
    setModalOpen(true)
  }

  const handleNavigate = (index: number) => {
    setCurrentIndex(index)
    setCurrentImage(allImages[index])
  }
  return (
    <section id="ski-golf-tour" className="py-20 bg-background scroll-mt-20">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent-bright/10 border border-accent-bright/20 px-4 py-2 rounded-full text-sm font-medium text-accent-bright mb-4">
              Winter Special • 2026 Season
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-balance mb-4">
              Golf Tour in Georgia 2026
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              8 Days / 7 Nights - Championship Golf with Mountain Skiing Experience
            </p>
          </div>

          {/* Hero Images */}
          <div className="relative mb-12 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2 gap-1">
              <div 
                className="relative h-64 md:h-80 overflow-hidden group cursor-pointer"
                onClick={() => openImageModal('/images/ski-golf-tour-15.jpeg', 'Tbilisi Hills Golf Club - Championship Golf')}
              >
                <img 
                  src="/images/ski-golf-tour-15.jpeg" 
                  alt="Tbilisi Hills Golf Club" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium mb-1">Championship Golf</p>
                  <p className="text-2xl font-bold">Tbilisi Hills</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 rounded-full p-4">
                    <svg className="w-8 h-8 text-accent-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div 
                className="relative h-64 md:h-80 overflow-hidden group cursor-pointer"
                onClick={() => openImageModal('/images/ski-golf-tour-5.jpeg', 'Gudauri Ski Resort - Mountain Skiing')}
              >
                <img 
                  src="/images/ski-golf-tour-5.jpeg" 
                  alt="Gudauri Ski Resort" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium mb-1">Mountain Skiing</p>
                  <p className="text-2xl font-bold">Gudauri Resort</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 rounded-full p-4">
                    <svg className="w-8 h-8 text-accent-bright" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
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
                  <p className="text-base">8 Days / 7 Nights</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Season</p>
                  <p className="text-base">Winter 2026</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Activities</p>
                  <p className="text-base">3 Golf Courses + 2 Days Skiing + Cultural Tours</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Accommodation</p>
                  <p className="text-base">Premium hotels in Tbilisi & Gudauri</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Tour Highlights</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-border/50">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent-bright/10 rounded-lg flex items-center justify-center">
                      <span className="text-xl">⛳</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">3 Championship Golf Courses</h4>
                      <p className="text-sm text-muted-foreground">
                        Tbilisi Hills, Ambassadori Kachreti & Paragraph Tabori
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent-bright/10 rounded-lg flex items-center justify-center">
                      <span className="text-xl">⛷️</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">2-Day Ski Pass Included</h4>
                      <p className="text-sm text-muted-foreground">
                        Gudauri Ski Resort in the Caucasus Mountains
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent-bright/10 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🏛️</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">UNESCO Heritage Sites</h4>
                      <p className="text-sm text-muted-foreground">
                        Mtskheta, Jvari Church & Svetitskhoveli Cathedral
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-accent-bright/10 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🍷</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Kakheti Wine Region</h4>
                      <p className="text-sm text-muted-foreground">
                        Bodbe Monastery, Signagi & traditional restaurants
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="day-1" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    1
                  </div>
                  <span>Day 1: Arrival in Tbilisi</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <ul className="space-y-2.5 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>VIP Meet & Greet at Tbilisi International Airport</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Private transfer to hotel in Tbilisi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Check-in and leisure time to rest</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>19:00 — Optional dinner at the restaurant</span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {[
                    { src: '/images/ski-golf-tour-0.jpeg', alt: 'Tbilisi Panorama' },
                    { src: '/images/ski-golf-tour-1.jpeg', alt: 'Georgian Cuisine' },
                    { src: '/images/ski-golf-tour-2.jpeg', alt: 'Alazani Restaurant' }
                  ].map((img, idx) => (
                    <ClickableImage
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className="h-40"
                      caption={img.alt}
                      onClick={() => openImageModal(img.src, img.alt, [
                        { src: '/images/ski-golf-tour-0.jpeg', alt: 'Tbilisi Panorama' },
                        { src: '/images/ski-golf-tour-1.jpeg', alt: 'Georgian Cuisine' },
                        { src: '/images/ski-golf-tour-2.jpeg', alt: 'Alazani Restaurant' }
                      ], idx)}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-2" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    2
                  </div>
                  <span>Day 2: Sightseeing & Skiing</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🍳</span>
                    <span>Breakfast at the hotel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏰</span>
                    <span>Trip to Ananuri Fortress and Jinvali Lake</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🚐</span>
                    <span>Transfer to Gudauri Ski Resort</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏨</span>
                    <span>Accommodation in hotel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛷️</span>
                    <span>Time to rent skis and drive to lifts</span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {[
                    { src: '/images/ski-golf-tour-3.jpeg', alt: 'Ananuri Fortress' },
                    { src: '/images/ski-golf-tour-4.jpeg', alt: 'Jinvali Lake' },
                    { src: '/images/ski-golf-tour-5.jpeg', alt: 'Gudauri Resort' },
                    { src: '/images/ski-golf-tour-6.jpeg', alt: 'Mountain Views' },
                    { src: '/images/ski-golf-tour-7.jpeg', alt: 'Ski Equipment' },
                    { src: '/images/ski-golf-tour-8.jpeg', alt: 'Ski Lifts' }
                  ].map((img, idx) => (
                    <ClickableImage
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className="h-40"
                      caption={img.alt}
                      onClick={() => openImageModal(img.src, img.alt, [
                        { src: '/images/ski-golf-tour-3.jpeg', alt: 'Ananuri Fortress' },
                        { src: '/images/ski-golf-tour-4.jpeg', alt: 'Jinvali Lake' },
                        { src: '/images/ski-golf-tour-5.jpeg', alt: 'Gudauri Resort' },
                        { src: '/images/ski-golf-tour-6.jpeg', alt: 'Mountain Views' },
                        { src: '/images/ski-golf-tour-7.jpeg', alt: 'Ski Equipment' },
                        { src: '/images/ski-golf-tour-8.jpeg', alt: 'Ski Lifts' }
                      ], idx)}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-3" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    3
                  </div>
                  <span>Day 3: Skiing</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛷️</span>
                    <span>Full day in Gudauri</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🎫</span>
                    <span>Skiing with 2-day lift pass included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏨</span>
                    <span>Gudauri overnight</span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {[
                    { src: '/images/ski-golf-tour-9.jpeg', alt: 'Skiing in Gudauri' },
                    { src: '/images/ski-golf-tour-10.jpeg', alt: 'Gudauri Slopes - Mountain Views' }
                  ].map((img, idx) => (
                    <ClickableImage
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className="h-48"
                      caption={img.alt}
                      onClick={() => openImageModal(img.src, img.alt, [
                        { src: '/images/ski-golf-tour-9.jpeg', alt: 'Skiing in Gudauri' },
                        { src: '/images/ski-golf-tour-10.jpeg', alt: 'Gudauri Slopes - Mountain Views' }
                      ], idx)}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-4" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    4
                  </div>
                  <span>Day 4: Cultural Discovery</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🕐</span>
                    <span>08:00 — Breakfast</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏛️</span>
                    <span>12:00 — Check out and drive for Mtskheta tour</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛪</span>
                    <span>Visit Jvari Church and Svetitskhoveli Cathedral (UNESCO sites)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏨</span>
                    <span>Return to Tbilisi overnight</span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {[
                    { src: '/images/ski-golf-tour-11.jpeg', alt: 'Jvari Church - UNESCO Heritage' },
                    { src: '/images/ski-golf-tour-12.jpeg', alt: 'Jvari Monastery' },
                    { src: '/images/ski-golf-tour-13.jpeg', alt: 'Svetitskhoveli Cathedral' },
                    { src: '/images/ski-golf-tour-14.jpeg', alt: 'Mtskheta - Ancient Capital' }
                  ].map((img, idx) => (
                    <ClickableImage
                      key={idx}
                      src={img.src}
                      alt={img.alt}
                      className="h-48"
                      caption={img.alt}
                      onClick={() => openImageModal(img.src, img.alt, [
                        { src: '/images/ski-golf-tour-11.jpeg', alt: 'Jvari Church - UNESCO Heritage' },
                        { src: '/images/ski-golf-tour-12.jpeg', alt: 'Jvari Monastery' },
                        { src: '/images/ski-golf-tour-13.jpeg', alt: 'Svetitskhoveli Cathedral' },
                        { src: '/images/ski-golf-tour-14.jpeg', alt: 'Mtskheta - Ancient Capital' }
                      ], idx)}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-5" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    5
                  </div>
                  <span>Day 5: Golf & Cultural Discovery</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <div className="bg-accent-bright/5 p-4 rounded-lg mb-4">
                  <p className="text-sm font-semibold mb-2">⛳ Tbilisi Hills Golf Club</p>
                  <p className="text-xs text-muted-foreground">
                    Georgia's first 18-hole championship course, member of European Tour Destinations network
                  </p>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🕐</span>
                    <span>08:00 — Breakfast</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛳</span>
                    <span>09:00 — Drive to Tbilisi Hills Golf Club</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏌️</span>
                    <span>09:30 — Full-day golf experience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🚐</span>
                    <span>Private minibus at guests' disposal</span>
                  </li>
                </ul>
                <p className="font-semibold mt-4 text-sm">🏛️ Tbilisi City Tour includes:</p>
                <ul className="space-y-1 text-sm ml-6 list-disc">
                  <li>Narikala Fortress (cable car ride included)</li>
                  <li>Bridge of Peace</li>
                  <li>Holy Trinity Cathedral (Sameba)</li>
                </ul>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-15.jpeg" alt="Tbilisi Hills Golf" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Tbilisi Hills</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-16.jpeg" alt="Golf Course" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Golf Course</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-17.jpeg" alt="Golf Club" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Club House</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-18.jpeg" alt="Golf Tournament" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Tournament</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-19.jpeg" alt="Restaurant" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Restaurant ONO</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-20.jpeg" alt="Golf Facilities" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Facilities</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-21.jpeg" alt="Holy Trinity" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Holy Trinity</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-22.jpeg" alt="Narikala Fortress" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Narikala Fortress</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-23.jpeg" alt="Tbilisi Winter" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Tbilisi Winter</p>
                  </div>
                  <div className="relative h-40 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-24.jpeg" alt="Bridge of Peace" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Bridge of Peace</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-6" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    6
                  </div>
                  <span>Day 6: Golf & Wine Region</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛳</span>
                    <span>Full day at Ambassadori Kachreti Golf Club</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🍷</span>
                    <span>Wine region excursion: Bodbe Monastery & Signagi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🍽️</span>
                    <span>Optional dinner in authentic traditional restaurant</span>
                  </li>
                </ul>
                <h4 className="font-semibold text-sm mt-4 mb-2">🏌️ Ambassadori Kachreti Golf Resort</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                  {[25, 26, 27, 28, 29, 30, 31, 32, 33, 34].map((num) => (
                    <div key={num} className="relative h-32 rounded-lg overflow-hidden group">
                      <img src={`/images/ski-golf-tour-${num}.jpeg`} alt={`Ambassadori ${num}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
                
                <h4 className="font-semibold text-sm mt-4 mb-2">⛪ Bodbe Monastery</h4>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="relative h-32 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-35.jpeg" alt="Bodbe Monastery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="relative h-32 rounded-lg overflow-hidden group">
                    <img src="/images/ski-golf-tour-36.jpeg" alt="Bodbe Monastery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </div>

                <h4 className="font-semibold text-sm mt-4 mb-2">🏘️ Signagi - City of Love</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                  {[37, 38, 39, 40, 41, 42].map((num) => (
                    <div key={num} className="relative h-32 rounded-lg overflow-hidden group">
                      <img src={`/images/ski-golf-tour-${num}.jpeg`} alt={`Signagi ${num}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>

                <h4 className="font-semibold text-sm mt-4 mb-2">🍷 Evening in Tbilisi & Georgian Culture</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                  {[43, 44, 45, 46, 47, 48, 49, 50].map((num) => (
                    <div key={num} className="relative h-32 rounded-lg overflow-hidden group">
                      <img src={`/images/ski-golf-tour-${num}.jpeg`} alt={`Tbilisi ${num}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-7" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    7
                  </div>
                  <span>Day 7: Golf at Paragraph Tabori</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6 space-y-4">
                <div className="bg-accent-bright/5 p-4 rounded-lg mb-4">
                  <p className="text-sm font-semibold mb-2">⛳ Paragraph Golf & Spa Tabori</p>
                  <p className="text-xs text-muted-foreground">
                    Located on Mount Tabori above Tbilisi with panoramic views, 9-hole course with dramatic elevation changes
                  </p>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🕐</span>
                    <span>08:00 — Breakfast</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">⛳</span>
                    <span>09:00 — Drive to Paragraph Golf & Spa Tabori</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🏌️</span>
                    <span>09:30 — Arrival and golf day</span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">
                  {[51, 52, 53, 54, 55, 56].map((num) => (
                    <div key={num} className="relative h-40 rounded-lg overflow-hidden group">
                      <img src={`/images/ski-golf-tour-${num}.jpeg`} alt={`Paragraph Tabori ${num}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <p className="absolute bottom-3 left-3 text-white text-xs font-medium">Paragraph Tabori</p>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="day-8" className="border rounded-lg px-6 bg-background hover:border-accent-bright/30 transition-colors">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline py-5">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-bright/10 flex items-center justify-center text-accent-bright font-bold">
                    8
                  </div>
                  <span>Day 8: Departure</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-4 pb-6">
                <ul className="space-y-2 text-sm leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🍳</span>
                    <span>Breakfast at the hotel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">🧳</span>
                    <span>Check-out</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent-bright">✈️</span>
                    <span>Private transfer to Tbilisi International Airport</span>
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="grid gap-6 md:grid-cols-2 mt-8">
            <Card className="border-accent-bright/30 bg-gradient-to-br from-accent-bright/10 to-accent-bright/5">
              <CardHeader>
                <CardTitle className="text-xl">Price Includes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Accommodation 8 days / 7 nights in double room</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>7 breakfasts</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>2 transfers from/to airport</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Tours on Days 2, 4, 5, 6</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>2-day ski lift card</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>2 Golf days</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Buggy for golf</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Tbilisi city tour</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-accent-bright flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Local guide every day (except Day 3)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-xl">Not Included</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span>Lunches and dinners</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span>Ski equipment rental</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span>Green fees at Ambassadori Kachreti (Day 6)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hotel Options Section */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Accommodation Options</h3>
            <p className="text-center text-muted-foreground mb-8">Choose from our carefully selected partner hotels</p>
            
            <div className="space-y-8">
              {/* Q1 Hotels */}
              <Card className="border-border/50 overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="bg-accent-bright text-white px-3 py-1 rounded-full text-sm font-bold">Q1</span>
                    <span>Rustaveli Palace Tbilisi Center & Gudauri Inn</span>
                    <span className="text-sm text-muted-foreground">3★</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Free transfers to lifts at 9 AM and 4 PM</p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { num: 57, alt: 'Rustaveli Palace Exterior' },
                      { num: 58, alt: 'Rustaveli Palace Room' },
                      { num: 59, alt: 'Gudauri Inn Exterior' },
                      { num: 60, alt: 'Gudauri Inn Room' }
                    ].map((img, idx) => (
                      <ClickableImage
                        key={img.num}
                        src={`/images/ski-golf-tour-${img.num}.jpeg`}
                        alt={img.alt}
                        className="h-32"
                        onClick={() => openImageModal(`/images/ski-golf-tour-${img.num}.jpeg`, img.alt, [
                          { src: '/images/ski-golf-tour-57.jpeg', alt: 'Rustaveli Palace Exterior' },
                          { src: '/images/ski-golf-tour-58.jpeg', alt: 'Rustaveli Palace Room' },
                          { src: '/images/ski-golf-tour-59.jpeg', alt: 'Gudauri Inn Exterior' },
                          { src: '/images/ski-golf-tour-60.jpeg', alt: 'Gudauri Inn Room' }
                        ], idx)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Q2 Hotels */}
              <Card className="border-border/50 overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="bg-accent-bright text-white px-3 py-1 rounded-full text-sm font-bold">Q2</span>
                    <span>Hilton Garden Inn / Holiday Inn & Marco Polo Gudauri</span>
                    <span className="text-sm text-muted-foreground">4★ Premium</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Lifts near the hotel</p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { num: 61, alt: 'Hilton Garden Inn Exterior', ext: 'jpeg' },
                      { num: 62, alt: 'Hilton Garden Inn Room', ext: 'jpeg' },
                      { num: 63, alt: 'Holiday Inn Tbilisi', ext: 'jpeg' },
                      { num: 64, alt: 'Holiday Inn Room', ext: 'png' },
                      { num: 65, alt: 'Marco Polo Gudauri Exterior', ext: 'jpeg' },
                      { num: 66, alt: 'Marco Polo Gudauri Room', ext: 'jpeg' }
                    ].map((img, idx) => (
                      <ClickableImage
                        key={img.num}
                        src={`/images/ski-golf-tour-${img.num}.${img.ext}`}
                        alt={img.alt}
                        className="h-32"
                        onClick={() => openImageModal(`/images/ski-golf-tour-${img.num}.${img.ext}`, img.alt, [
                          { src: '/images/ski-golf-tour-61.jpeg', alt: 'Hilton Garden Inn Exterior' },
                          { src: '/images/ski-golf-tour-62.jpeg', alt: 'Hilton Garden Inn Room' },
                          { src: '/images/ski-golf-tour-63.jpeg', alt: 'Holiday Inn Tbilisi' },
                          { src: '/images/ski-golf-tour-64.png', alt: 'Holiday Inn Room' },
                          { src: '/images/ski-golf-tour-65.jpeg', alt: 'Marco Polo Gudauri Exterior' },
                          { src: '/images/ski-golf-tour-66.jpeg', alt: 'Marco Polo Gudauri Room' }
                        ], idx)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Q3 Hotels */}
              <Card className="border-border/50 overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="bg-accent-bright text-white px-3 py-1 rounded-full text-sm font-bold">Q3</span>
                    <span>Swissôtel / Radisson Blu Iveria & Gudauri Lodge</span>
                    <span className="text-sm text-muted-foreground">5★ Luxury</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Premium luxury experience</p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { num: 67, alt: 'Swissôtel Tbilisi Exterior' },
                      { num: 68, alt: 'Swissôtel Room' },
                      { num: 69, alt: 'Radisson Blu Iveria Exterior' },
                      { num: 70, alt: 'Radisson Blu Room' },
                      { num: 71, alt: 'Gudauri Lodge Exterior' },
                      { num: 72, alt: 'Gudauri Lodge Room' }
                    ].map((img, idx) => (
                      <ClickableImage
                        key={img.num}
                        src={`/images/ski-golf-tour-${img.num}.jpeg`}
                        alt={img.alt}
                        className="h-32"
                        onClick={() => openImageModal(`/images/ski-golf-tour-${img.num}.jpeg`, img.alt, [
                          { src: '/images/ski-golf-tour-67.jpeg', alt: 'Swissôtel Tbilisi Exterior' },
                          { src: '/images/ski-golf-tour-68.jpeg', alt: 'Swissôtel Room' },
                          { src: '/images/ski-golf-tour-69.jpeg', alt: 'Radisson Blu Iveria Exterior' },
                          { src: '/images/ski-golf-tour-70.jpeg', alt: 'Radisson Blu Room' },
                          { src: '/images/ski-golf-tour-71.jpeg', alt: 'Gudauri Lodge Exterior' },
                          { src: '/images/ski-golf-tour-72.jpeg', alt: 'Gudauri Lodge Room' }
                        ], idx)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a 
              href="#questionnaire"
              className="inline-flex items-center justify-center bg-accent-bright text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-bright/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Request Golf Tour Quote
            </a>
          </div>
        </div>
      </div>

      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        imageSrc={currentImage.src}
        imageAlt={currentImage.alt}
        images={allImages}
        currentIndex={currentIndex}
        onNavigate={handleNavigate}
      />
    </section>
  )
}
