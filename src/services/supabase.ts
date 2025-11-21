import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// TODO: Replace with your actual Supabase URL and Anon Key
const SUPABASE_URL = 'https://fvptpbkzygsxwoxxcqhg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2cHRwYmt6eWdzeHdveHhjcWhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTQ0MDAsImV4cCI6MjA3NzkzMDQwMH0.CDEv9rN7N1PWc_F9zfexufh_sY4vjeqall-sStzXdVw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
