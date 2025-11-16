'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/hooks/use-toast'

export function QuestionnaireForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    phone: '',
    email: '',
    arrivalDate: '',
    departureDate: '',
    groupSize: [] as string[],
    golfCourses: [] as string[],
    rounds: [] as string[],
    rentalClubs: '',
    teeTime: [] as string[],
    buggy: '',
    competitionHelp: '',
    prizesHelp: '',
    combineTours: '',
    accommodation: '',
    culturalAdventures: '',
    comments: '',
  })

  const handleCheckboxChange = (field: string, value: string) => {
    setFormData(prev => {
      const currentValues = prev[field as keyof typeof prev] as string[]
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value]
      return { ...prev, [field]: newValues }
    })
  }

  const handleRadioChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/questionnaire', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: 'Success!',
          description: 'Your questionnaire has been submitted. We\'ll contact you soon!',
        })
        // Reset form
        setFormData({
          name: '',
          country: '',
          phone: '',
          email: '',
          arrivalDate: '',
          departureDate: '',
          groupSize: [],
          golfCourses: [],
          rounds: [],
          rentalClubs: '',
          teeTime: [],
          buggy: '',
          competitionHelp: '',
          prizesHelp: '',
          combineTours: '',
          accommodation: '',
          culturalAdventures: '',
          comments: '',
        })
      } else {
        throw new Error('Submission failed')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit questionnaire. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="questionnaire" className="py-12 md:py-20 bg-background scroll-mt-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance mb-3 md:mb-4">
              Plan Your Golf Tour
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Fill out the questionnaire and we'll provide you with a customized tour itinerary and our best offer
            </p>
          </div>

          <Card className="border-border/50 shadow-lg">
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl md:text-2xl">Golf Tour Questionnaire</CardTitle>
              <CardDescription className="text-sm">
                Tell us about your preferences and we'll create the perfect golf experience in Georgia
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-base md:text-lg font-semibold border-b pb-2">Contact Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Name and Surname *</Label>
                    <Input
                      id="name"
                      required
                      className="h-11"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-sm font-medium">Country or Region *</Label>
                    <Input
                      id="country"
                      required
                      className="h-11"
                      value={formData.country}
                      onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        className="h-11"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        className="h-11"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="arrivalDate" className="text-sm font-medium">Tentative Arrival Date</Label>
                      <Input
                        id="arrivalDate"
                        type="date"
                        className="h-11"
                        value={formData.arrivalDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, arrivalDate: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="departureDate" className="text-sm font-medium">Tentative Departure Date</Label>
                      <Input
                        id="departureDate"
                        type="date"
                        className="h-11"
                        value={formData.departureDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, departureDate: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Golf Preferences */}
                <div className="space-y-4">
                  <h3 className="text-base md:text-lg font-semibold border-b pb-2">Golf Preferences</h3>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">What is the composition of golf players?</Label>
                    <div className="space-y-2.5">
                      {['6-10 players', '10-14 players', '14-20 players', 'More than 20 players', 'Other'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`group-${option}`}
                            checked={formData.groupSize.includes(option)}
                            onCheckedChange={() => handleCheckboxChange('groupSize', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`group-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Which golf course would you like to play?</Label>
                    <div className="space-y-2.5">
                      {['Tbilisi Hills golf club', 'Tabori golf club', 'Ambassadori golf club', 'All three'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`course-${option}`}
                            checked={formData.golfCourses.includes(option)}
                            onCheckedChange={() => handleCheckboxChange('golfCourses', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`course-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">How many rounds would you like to play?</Label>
                    <div className="space-y-2.5">
                      {['5 rounds', '4 rounds', '3 rounds', '2 rounds', '1 round'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`rounds-${option}`}
                            checked={formData.rounds.includes(option)}
                            onCheckedChange={() => handleCheckboxChange('rounds', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`rounds-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you need rental clubs?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`rental-${option}`}
                            checked={formData.rentalClubs === option}
                            onCheckedChange={() => handleRadioChange('rentalClubs', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`rental-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">When would you like tee times to start?</Label>
                    <div className="space-y-2.5">
                      {['9 am', '10 am', '11 am', 'Other'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`tee-${option}`}
                            checked={formData.teeTime.includes(option)}
                            onCheckedChange={() => handleCheckboxChange('teeTime', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`tee-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you need buggy?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`buggy-${option}`}
                            checked={formData.buggy === option}
                            onCheckedChange={() => handleRadioChange('buggy', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`buggy-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you need help with internal competition?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`competition-${option}`}
                            checked={formData.competitionHelp === option}
                            onCheckedChange={() => handleRadioChange('competitionHelp', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`competition-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you need help with prizes?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`prizes-${option}`}
                            checked={formData.prizesHelp === option}
                            onCheckedChange={() => handleRadioChange('prizesHelp', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`prizes-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tour Preferences */}
                <div className="space-y-4">
                  <h3 className="text-base md:text-lg font-semibold border-b pb-2">Tour Preferences</h3>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you like to combine golf with tours?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`tours-${option}`}
                            checked={formData.combineTours === option}
                            onCheckedChange={() => handleRadioChange('combineTours', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`tours-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you like us to assist with accommodation?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`accommodation-${option}`}
                            checked={formData.accommodation === option}
                            onCheckedChange={() => handleRadioChange('accommodation', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`accommodation-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Would you be interested in cultural, sightseeing and culinary adventures?</Label>
                    <div className="space-y-2.5">
                      {['Yes', 'No'].map((option) => (
                        <div key={option} className="flex items-center space-x-3 p-2 rounded hover:bg-muted/50 transition-colors">
                          <Checkbox
                            id={`cultural-${option}`}
                            checked={formData.culturalAdventures === option}
                            onCheckedChange={() => handleRadioChange('culturalAdventures', option)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`cultural-${option}`} className="text-sm cursor-pointer flex-1">
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comments */}
                <div className="space-y-2">
                  <Label htmlFor="comments" className="text-sm font-medium">Additional Comments or Special Requests</Label>
                  <Textarea
                    id="comments"
                    rows={4}
                    placeholder="Tell us anything else we should know..."
                    className="resize-none"
                    value={formData.comments}
                    onChange={(e) => setFormData(prev => ({ ...prev, comments: e.target.value }))}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent-bright text-accent-bright-foreground hover:bg-accent-bright/90 shadow-lg hover:shadow-xl transition-all min-h-[48px]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
