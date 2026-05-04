import { createClient } from '@supabase/supabase-js';

// Fallback to placeholder strings to prevent initialization errors from crashing the app
// The app will still mount, but Supabase calls will fail gracefully with clear errors
const supabaseUrl = 'https://wpkqrkhehcmdfnsgqdbq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indwa3Fya2hlaGNtZGZuc2dxZGJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MTQ5MzgsImV4cCI6MjA5MzQ5MDkzOH0.QDH3xzDf_pA9_zyfDP2NjyWVoSyI-eWZCc9MHmVasKo';

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn('Supabase credentials are missing. Check your environment variables.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);