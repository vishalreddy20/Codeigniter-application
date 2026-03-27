-- Codeigniter application consolidated schema export
-- Generated for final submission usage

-- Teachers table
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

CREATE INDEX IF NOT EXISTS idx_teachers_user_id ON teachers(user_id);
CREATE INDEX IF NOT EXISTS idx_teachers_university ON teachers(university_name);
CREATE INDEX IF NOT EXISTS idx_teachers_subject ON teachers(subject);

-- Timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_teachers_updated_at ON teachers;
CREATE TRIGGER update_teachers_updated_at
  BEFORE UPDATE ON teachers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row level security
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can view all teachers" ON teachers;
CREATE POLICY "Authenticated users can view all teachers"
  ON teachers
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Users can create their own teacher profile" ON teachers;
CREATE POLICY "Users can create their own teacher profile"
  ON teachers
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Teachers can update own profile" ON teachers;
CREATE POLICY "Teachers can update own profile"
  ON teachers
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Teachers can delete own profile" ON teachers;
CREATE POLICY "Teachers can delete own profile"
  ON teachers
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Users view
CREATE OR REPLACE VIEW users_with_teachers AS
SELECT
  t.user_id AS id,
  au.email,
  t.first_name,
  t.last_name,
  au.created_at
FROM teachers t
JOIN auth.users au ON t.user_id = au.id;

GRANT SELECT ON users_with_teachers TO authenticated;

-- Teachers view with email
CREATE OR REPLACE VIEW teachers_with_email AS
SELECT
  t.*,
  au.email
FROM teachers t
JOIN auth.users au ON t.user_id = au.id;

GRANT SELECT ON teachers_with_email TO authenticated;
