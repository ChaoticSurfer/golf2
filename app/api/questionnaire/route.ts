import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    console.log('[v0] Questionnaire submission started')
    
    const data = await request.json()
    console.log('[v0] Request data parsed:', { name: data.name, email: data.email })
    
    const supabase = await createClient()
    console.log('[v0] Supabase client created')
    
    // Prepare the data for database insertion
    const questionnaireData = {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      country: data.country || null,
      tour_type: data.tourType || null,
      arrival_date: data.arrivalDate || null,
      departure_date: data.departureDate || null,
      number_of_persons: data.numberOfPersons ? parseInt(data.numberOfPersons) : null,
      single_rooms: data.singleRooms ? parseInt(data.singleRooms) : null,
      twin_rooms: data.twinRooms ? parseInt(data.twinRooms) : null,
      suite_rooms: data.suiteRooms ? parseInt(data.suiteRooms) : null,
      hotel_class: data.hotelClass || null,
      number_of_rounds: data.numberOfRounds ? parseInt(data.numberOfRounds) : null,
      golf_courses: data.golfCourses || [],
      golf_clinics: data.golfClinics === 'yes',
      spa_treatments: data.spaTreatments === 'yes',
      wine_tour: data.wineTour === 'yes',
      kazbegi_tour: data.kazbegiTour === 'yes',
      ski_package: data.skiPackage === 'yes',
      ski_resort: data.skiResort || null,
      other_activities: data.otherActivities || null,
      additional_comments: data.additionalComments || null,
      submitted_from_ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      user_agent: request.headers.get('user-agent') || 'unknown',
    }
    
    console.log('[v0] Prepared data for insertion:', { 
      name: questionnaireData.name, 
      email: questionnaireData.email,
      fieldsCount: Object.keys(questionnaireData).length 
    })
    
    // Insert into Supabase
    const { data: insertedData, error } = await supabase
      .from('questionnaire_responses')
      .insert(questionnaireData)
      .select()
      .single()
    
    if (error) {
      console.error('[v0] Supabase error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      })
      throw error
    }
    
    console.log('[v0] Questionnaire saved to Supabase:', {
      id: insertedData.id,
      name: insertedData.name,
      email: insertedData.email,
      timestamp: insertedData.created_at,
    })
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Questionnaire submitted successfully',
        id: insertedData.id
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Error processing questionnaire:', {
      error: error,
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
    })
    
    return NextResponse.json(
      { 
        success: false, 
        message: error instanceof Error ? error.message : 'Failed to submit questionnaire',
        ...(process.env.NODE_ENV === 'development' && { 
          error: error instanceof Error ? error.message : String(error) 
        })
      },
      { status: 500 }
    )
  }
}
