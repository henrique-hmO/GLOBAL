'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Globe,
  TrendingUp,
  Zap,
  Copy,
  LogOut,
  Crown,
  Gift,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import { getCurrentUser, getUserProfile, signOut } from '@/lib/auth'
import { supabase, type Profile, type Strategy } from '@/lib/supabase'
import { PLAN_LIMITS, canAccessFeature } from '@/lib/types'

export default function DashboardPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/login')
        return
      }

      const userProfile = await getUserProfile(user.id)
      setProfile(userProfile)

      // Carregar estratégias
      const { data: strategiesData } = await supabase
        .from('strategies')
        .select('*')
        .order('is_trending', { ascending: false })
        .limit(20)

      setStrategies(strategiesData || [])
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await signOut()
    router.push('/')
  }

  async function viewStrategy(strategy: Strategy) {
    if (!profile) return

    const canAccess = canAccessFeature(
      profile.plan,
      'strategy',
      profile.strategies_used
    )

    if (!canAccess && profile.plan === 'free' && profile.free_trial_used) {
      alert('Você já usou seu teste grátis. Assine um plano para continuar!')
      return
    }

    if (!canAccess && profile.plan !== 'free') {
      alert(`Limite de estratégias atingido no plano ${profile.plan.toUpperCase()}. Faça upgrade!`)
      return
    }

    setSelectedStrategy(strategy)

    // Incrementar uso
    await supabase
      .from('profiles')
      .update({
        strategies_used: profile.strategies_used + 1,
        free_trial_used: profile.plan === 'free' ? true : profile.free_trial_used,
      })
      .eq('id', profile.id)

    // Incrementar views
    await supabase
      .from('strategies')
      .update({ views: strategy.views + 1 })
      .eq('id', strategy.id)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!profile) return null

  const planLimits = PLAN_LIMITS[profile.plan]
  const strategiesRemaining =
    planLimits.strategies === -1
      ? 'Ilimitado'
      : planLimits.strategies - profile.strategies_used

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-xl font-bold">Global Market</h1>
                <p className="text-sm text-gray-600">Olá, {profile.full_name || 'Usuário'}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {profile.is_admin && (
                <Button
                  onClick={() => router.push('/admin')}
                  variant="outline"
                  className="border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Admin
                </Button>
              )}
              <Button onClick={handleLogout} variant="ghost">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Plan Status */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-pink-600 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase">Seu Plano</span>
            </div>
            <p className="text-3xl font-bold capitalize">{profile.plan}</p>
            <p className="text-sm text-white/80 mt-1">
              {profile.plan === 'free' ? 'Teste Grátis' : `R$ ${planLimits.price}/mês`}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-semibold text-gray-600">Estratégias</span>
            </div>
            <p className="text-3xl font-bold">{strategiesRemaining}</p>
            <p className="text-sm text-gray-600 mt-1">
              {profile.strategies_used} usadas este mês
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              <span className="text-sm font-semibold text-gray-600">Ferramentas</span>
            </div>
            <p className="text-3xl font-bold">
              {profile.plan === 'free' ? '0' : profile.scale_uses + profile.clone_uses}
            </p>
            <p className="text-sm text-gray-600 mt-1">Scale + Clone usados</p>
          </div>
        </div>

        {/* Upgrade Banner */}
        {profile.plan === 'free' && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <Gift className="w-8 h-8 text-yellow-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">
                  Você usou seu teste grátis! 🎉
                </h3>
                <p className="text-gray-700 mb-4">
                  Assine agora e tenha acesso a estratégias ilimitadas, ferramentas de
                  clonagem e Scale Gen. Cancele quando quiser.
                </p>
                <Button className="bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700">
                  Ver Planos
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Strategies Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Estratégias em Alta</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>{strategies.length} produtos disponíveis</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strategies.map((strategy) => (
              <div
                key={strategy.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => viewStrategy(strategy)}
              >
                <div className="h-48 bg-gradient-to-br from-indigo-500 to-pink-500 relative">
                  {strategy.is_trending && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                      🔥 TRENDING
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <TrendingUp className="w-16 h-16 text-white/50" />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                      {strategy.category}
                    </span>
                    <span className="text-xs text-gray-500">{strategy.country}</span>
                  </div>

                  <h3 className="font-bold text-lg mb-2 group-hover:text-indigo-600 transition-colors">
                    {strategy.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {strategy.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{strategy.views} visualizações</span>
                    <ChevronRight className="w-5 h-5 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strategy Modal */}
      {selectedStrategy && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedStrategy(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{selectedStrategy.title}</h2>
              <Button variant="ghost" onClick={() => setSelectedStrategy(null)}>
                ✕
              </Button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Copy className="w-5 h-5 text-indigo-600" />
                  Copy de Marketing
                </h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedStrategy.marketing_copy}
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Estratégia de Funil
                </h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedStrategy.funnel_strategy}
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Plataformas Utilizadas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedStrategy.platforms.map((platform, index) => (
                    <span
                      key={index}
                      className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {profile.plan !== 'free' && (
                <div className="flex gap-4">
                  <Button className="flex-1 bg-gradient-to-r from-indigo-600 to-pink-600">
                    <Zap className="w-4 h-4 mr-2" />
                    Escalar com IA
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-600">
                    <Copy className="w-4 h-4 mr-2" />
                    Clonar Oferta
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
