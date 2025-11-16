-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Allow public to insert questionnaire responses" ON public.questionnaire_responses;

-- Create a more permissive policy that allows anonymous inserts
CREATE POLICY "Allow anonymous to insert questionnaire responses"
  ON public.questionnaire_responses
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Also allow authenticated users to insert
CREATE POLICY "Allow authenticated to insert questionnaire responses"
  ON public.questionnaire_responses
  FOR INSERT
  TO authenticated
  WITH CHECK (true);
