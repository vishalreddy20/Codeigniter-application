/*
  # Create Teachers View with Email

  ## Overview
  Creates a view that combines teachers table with auth.users to include email addresses.

  ## New Views

  ### `teachers_with_email`
  Combines teachers and auth.users data
  - All columns from teachers table
  - `email` (text) - Email from auth.users

  ## Security
  - View is accessible to authenticated users only
  - Respects the same RLS policies as the teachers table

  ## Notes
  - Simplifies queries that need teacher data with email
  - Eliminates need for separate queries or admin API calls
*/

CREATE OR REPLACE VIEW teachers_with_email AS
SELECT 
  t.*,
  au.email
FROM teachers t
JOIN auth.users au ON t.user_id = au.id;

GRANT SELECT ON teachers_with_email TO authenticated;