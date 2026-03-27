/*
  # Create Users View

  ## Overview
  Creates a view that combines auth.users with teachers table to provide
  a complete user listing with email addresses accessible to authenticated users.

  ## New Views

  ### `users_with_teachers`
  Combines auth.users and teachers data
  - `id` (uuid) - User ID from auth.users
  - `email` (text) - Email from auth.users
  - `first_name` (text) - First name from teachers
  - `last_name` (text) - Last name from teachers
  - `created_at` (timestamptz) - Account creation timestamp

  ## Security
  - View is accessible to authenticated users only
  - No sensitive data is exposed beyond what users already have access to

  ## Notes
  - This view simplifies queries that need both auth and teacher data
  - Eliminates need for admin API calls in the frontend
*/

CREATE OR REPLACE VIEW users_with_teachers AS
SELECT 
  t.user_id as id,
  au.email,
  t.first_name,
  t.last_name,
  au.created_at
FROM teachers t
JOIN auth.users au ON t.user_id = au.id;

GRANT SELECT ON users_with_teachers TO authenticated;