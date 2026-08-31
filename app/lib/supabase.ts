import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://iwxtpfyntoxdltnvbrom.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3eHRwZnludG94ZGx0bnZicm9tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxNzM5NzYsImV4cCI6MjEwMzc0OTk3Nn0.umgrlYSq-NEJeyMEHEPf6TqONw3AP-YvNuk9wYs3ziU";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);