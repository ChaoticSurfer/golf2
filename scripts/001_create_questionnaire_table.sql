-- Create questionnaire_responses table to store golf tour questionnaire submissions
CREATE TABLE IF NOT EXISTS public.questionnaire_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  
  -- Contact Information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  
  -- Tour Details
  tour_type TEXT,
  arrival_date DATE,
  departure_date DATE,
  number_of_persons INTEGER,
  single_rooms INTEGER,
  twin_rooms INTEGER,
  suite_rooms INTEGER,
  hotel_class TEXT,
  
  -- Golf Details
  number_of_rounds INTEGER,
  golf_courses TEXT[],
  golf_clinics BOOLEAN DEFAULT false,
  
  -- Additional Activities
  spa_treatments BOOLEAN DEFAULT false,
  wine_tour BOOLEAN DEFAULT false,
  kazbegi_tour BOOLEAN DEFAULT false,
  ski_package BOOLEAN DEFAULT false,
  ski_resort TEXT,
  other_activities TEXT,
  
  -- Other Information
  additional_comments TEXT,
  
  -- Metadata
  submitted_from_ip TEXT,
  user_agent TEXT
);

-- Enable RLS (Row Level Security) for security
ALTER TABLE public.questionnaire_responses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (public form submission)
-- But only authenticated admin users can view the responses
CREATE POLICY "Allow public to insert questionnaire responses"
  ON public.questionnaire_responses
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create policy to allow service role to view all responses (for admin access)
CREATE POLICY "Allow service role to view all responses"
  ON public.questionnaire_responses
  FOR SELECT
  TO service_role
  USING (true);

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_questionnaire_email ON public.questionnaire_responses(email);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_questionnaire_created_at ON public.questionnaire_responses(created_at DESC);
