import { createClient } from "@supabase/supabase-js";

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const rawKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Pastikan URL valid HTTP/HTTPS, jika tidak gunakan URL Supabase proyek Anda
const supabaseUrl = rawUrl.startsWith("http")
  ? rawUrl
  : "https://iwxtpfyntoxdltnvbrom.supabase.co";

const supabaseAnonKey =
  rawKey.length > 20
    ? rawKey
    : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3eHRwZnludG94ZGx0bnZicm9tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxNzM5NzYsImV4cCI6MjEwMzc0OTk3Nn0.umgrlYSq-NEJeyMEHEPf6TqONw3AP-YvNuk9wYs3ziU";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);