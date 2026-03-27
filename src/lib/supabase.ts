import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Teacher {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  university_name: string;
  gender: 'Male' | 'Female' | 'Other';
  year_joined: number;
  subject: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  created_at: string;
}

export interface TeacherWithUser extends Teacher {
  email: string;
}
