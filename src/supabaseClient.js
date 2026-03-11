import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.warn("Aviso: Chaves do Supabase não encontradas no .env.local");
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '')
