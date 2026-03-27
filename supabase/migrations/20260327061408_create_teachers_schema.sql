/*
  # Teacher Management System Schema

  ## Overview
  Creates the database schema for a teacher management system with user authentication
  and teacher profiles. Uses Supabase Auth for user management and a custom teachers table
  for extended profile information.

  ## New Tables
  
  ### `teachers`
  Extended profile information for teachers with 1-to-1 relationship to auth.users
  - `id` (uuid, primary key) - Unique identifier for teacher record
  - `user_id` (uuid, foreign key) - References auth.users(id), unique constraint for 1-to-1
  - `first_name` (text) - Teacher's first name
  - `last_name` (text) - Teacher's last name
  - `university_name` (text) - Name of university where teacher works
  - `gender` (text) - Gender (Male, Female, Other)
  - `year_joined` (integer) - Year the teacher joined the university
  - `subject` (text) - Subject/department the teacher teaches
  - `phone` (text) - Contact phone number (optional)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record last update timestamp

  ## Security
  
  ### Row Level Security (RLS)
  All tables have RLS enabled with the following policies:
  
  #### Teachers Table Policies
  1. **SELECT**: Authenticated users can view all teacher records
  2. **INSERT**: Authenticated users can create their own teacher profile
  3. **UPDATE**: Teachers can only update their own profile
  4. **DELETE**: Teachers can only delete their own profile
  
  ## Indexes
  - Unique index on `user_id` to enforce 1-to-1 relationship
  - Index on `university_name` for faster filtering
  - Index on `subject` for faster filtering

  ## Notes
  - Uses Supabase Auth (auth.users) for user authentication
  - Triggers automatically update the `updated_at` timestamp
  - Foreign key constraint ensures data integrity
*/

-- Create teachers table
CREATE TABLE IF NOT EXISTS teachers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  university_name text NOT NULL,
  gender text NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
  year_joined integer NOT NULL CHECK (year_joined >= 1900 AND year_joined <= 2100),
  subject text NOT NULL,
  phone text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_teachers_user_id ON teachers(user_id);
CREATE INDEX IF NOT EXISTS idx_teachers_university ON teachers(university_name);
CREATE INDEX IF NOT EXISTS idx_teachers_subject ON teachers(subject);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for teachers table
DROP TRIGGER IF EXISTS update_teachers_updated_at ON teachers;
CREATE TRIGGER update_teachers_updated_at
  BEFORE UPDATE ON teachers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;

-- RLS Policies for teachers table

-- Policy: Authenticated users can view all teachers
CREATE POLICY "Authenticated users can view all teachers"
  ON teachers
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Authenticated users can insert their own teacher profile
CREATE POLICY "Users can create their own teacher profile"
  ON teachers
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Teachers can update their own profile
CREATE POLICY "Teachers can update own profile"
  ON teachers
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy: Teachers can delete their own profile
CREATE POLICY "Teachers can delete own profile"
  ON teachers
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);