import { createClient } from '@supabase/supabase-js'

// Validação de variáveis de ambiente
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Criar cliente apenas se as variáveis estiverem configuradas
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Helper para verificar se o Supabase está configurado
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey)
}

export type Profile = {
  id: string
  email: string
  full_name?: string
  plan: 'free' | 'start' | 'growth' | 'pro'
  is_admin: boolean
  free_trial_used: boolean
  trial_ip?: string
  strategies_used: number
  scale_uses: number
  clone_uses: number
  created_at: string
  updated_at: string
}

export type Strategy = {
  id: string
  title: string
  description: string
  category: string
  country: string
  thumbnail_url?: string
  marketing_copy: string
  funnel_strategy: string
  platforms: string[]
  is_trending: boolean
  views: number
  created_at: string
}

export type Subscription = {
  id: string
  user_id: string
  plan: string
  status: 'active' | 'cancelled' | 'expired'
  started_at: string
  expires_at?: string
  payment_id?: string
  amount: number
}

export type Announcement = {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  is_active: boolean
  created_at: string
}
