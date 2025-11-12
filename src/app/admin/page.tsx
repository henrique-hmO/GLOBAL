'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Globe,
  Users,
  TrendingUp,
  DollarSign,
  Settings,
  Plus,
  Trash2,
  Edit,
  Crown,
  LogOut,
  Megaphone,
} from 'lucide-react'
import { getCurrentUser, getUserProfile, signOut, checkIfAdmin } from '@/lib/auth'
import { supabase, type Profile, type Strategy, type Announcement } from '@/lib/supabase'

export default function AdminPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'strategies' | 'announcements'>('overview')

  // States
  const [users, setUsers] = useState<Profile[]>([])
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
    totalStrategies: 0,
  })

  // Form states
  const [newStrategy, setNewStrategy] = useState({
    title: '',
    description: '',
    category: '',
    country: 'Brasil',
    marketing_copy: '',
    funnel_strategy: '',
    platforms: '',
    is_trending: false,
  })

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    message: '',
    type: 'info' as 'info' | 'warning' | 'success' | 'error',
  })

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

      const isAdmin = await checkIfAdmin(user.id)
      if (!isAdmin) {
        router.push('/dashboard')
        return
      }

      const userProfile = await getUserProfile(user.id)
      setProfile(userProfile)

      // Carregar usuários
      const { data: usersData } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
      setUsers(usersData || [])

      // Carregar estratégias
      const { data: strategiesData } = await supabase.from('strategies').select('*').order('created_at', { ascending: false })
      setStrategies(strategiesData || [])

      // Carregar avisos
      const { data: announcementsData } = await supabase.from('announcements').select('*').order('created_at', { ascending: false })
      setAnnouncements(announcementsData || [])

      // Calcular stats
      const { data: subscriptionsData } = await supabase.from('subscriptions').select('*').eq('status', 'active')

      const totalRevenue = subscriptionsData?.reduce((sum, sub) => sum + Number(sub.amount), 0) || 0

      setStats({
        totalUsers: usersData?.length || 0,
        activeSubscriptions: subscriptionsData?.length || 0,
        totalRevenue,
        totalStrategies: strategiesData?.length || 0,
      })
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

  async function createStrategy() {
    try {
      const platforms = newStrategy.platforms.split(',').map((p) => p.trim())

      await supabase.from('strategies').insert({
        ...newStrategy,
        platforms,
      })

      alert('Estratégia criada com sucesso!')
      setNewStrategy({
        title: '',
        description: '',
        category: '',
        country: 'Brasil',
        marketing_copy: '',
        funnel_strategy: '',
        platforms: '',
        is_trending: false,
      })
      loadData()
    } catch (error) {
      console.error('Erro ao criar estratégia:', error)
      alert('Erro ao criar estratégia')
    }
  }

  async function deleteStrategy(id: string) {
    if (!confirm('Tem certeza que deseja deletar esta estratégia?')) return

    try {
      await supabase.from('strategies').delete().eq('id', id)
      alert('Estratégia deletada!')
      loadData()
    } catch (error) {
      console.error('Erro ao deletar:', error)
    }
  }

  async function createAnnouncement() {
    try {
      await supabase.from('announcements').insert(newAnnouncement)
      alert('Aviso criado com sucesso!')
      setNewAnnouncement({ title: '', message: '', type: 'info' })
      loadData()
    } catch (error) {
      console.error('Erro ao criar aviso:', error)
      alert('Erro ao criar aviso')
    }
  }

  async function toggleAnnouncement(id: string, isActive: boolean) {
    try {
      await supabase.from('announcements').update({ is_active: !isActive }).eq('id', id)
      loadData()
    } catch (error) {
      console.error('Erro ao atualizar aviso:', error)
    }
  }

  async function deleteAnnouncement(id: string) {
    if (!confirm('Tem certeza que deseja deletar este aviso?')) return

    try {
      await supabase.from('announcements').delete().eq('id', id)
      loadData()
    } catch (error) {
      console.error('Erro ao deletar:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-12 h-12 text-purple-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Carregando painel admin...</p>
        </div>
      </div>
    )
  }

  if (!profile) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="w-8 h-8" />
              <div>
                <h1 className="text-xl font-bold">Painel Admin</h1>
                <p className="text-sm text-white/80">Global Market</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                onClick={() => router.push('/dashboard')}
                variant="ghost"
                className="text-white hover:bg-white/20"
              >
                <Globe className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button onClick={handleLogout} variant="ghost" className="text-white hover:bg-white/20">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <span className="text-sm font-semibold text-gray-600">Usuários</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="w-8 h-8 text-purple-600" />
              <span className="text-sm font-semibold text-gray-600">Assinaturas</span>
            </div>
            <p className="text-3xl font-bold">{stats.activeSubscriptions}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-8 h-8 text-green-600" />
              <span className="text-sm font-semibold text-gray-600">Receita</span>
            </div>
            <p className="text-3xl font-bold">
              R$ {stats.totalRevenue.toLocaleString('pt-BR')}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-8 h-8 text-indigo-600" />
              <span className="text-sm font-semibold text-gray-600">Estratégias</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalStrategies}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <div className="flex gap-4 px-6">
              {[
                { id: 'overview', label: 'Visão Geral', icon: Settings },
                { id: 'users', label: 'Usuários', icon: Users },
                { id: 'strategies', label: 'Estratégias', icon: TrendingUp },
                { id: 'announcements', label: 'Avisos', icon: Megaphone },
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-4 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-purple-600 text-purple-600'
                        : 'border-transparent text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Bem-vindo, Admin!</h2>
                <p className="text-gray-600">
                  Gerencie usuários, estratégias e avisos do Global Market.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-2">Ações Rápidas</h3>
                    <div className="space-y-2">
                      <Button
                        onClick={() => setActiveTab('strategies')}
                        className="w-full justify-start"
                        variant="ghost"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Estratégia
                      </Button>
                      <Button
                        onClick={() => setActiveTab('announcements')}
                        className="w-full justify-start"
                        variant="ghost"
                      >
                        <Megaphone className="w-4 h-4 mr-2" />
                        Criar Aviso
                      </Button>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-2">Status do Sistema</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Banco de Dados</span>
                        <span className="text-green-600 font-semibold">✓ Online</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Autenticação</span>
                        <span className="text-green-600 font-semibold">✓ Ativo</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pagamentos</span>
                        <span className="text-yellow-600 font-semibold">⚠ Configurar</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Usuários ({users.length})</h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Nome</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Plano</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Admin</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-600">Cadastro</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">{user.full_name || 'N/A'}</td>
                          <td className="py-3 px-4">{user.email}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                user.plan === 'pro'
                                  ? 'bg-purple-100 text-purple-700'
                                  : user.plan === 'growth'
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : user.plan === 'start'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {user.plan.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {user.is_admin ? (
                              <Crown className="w-4 h-4 text-purple-600" />
                            ) : (
                              '-'
                            )}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {new Date(user.created_at).toLocaleDateString('pt-BR')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Strategies Tab */}
            {activeTab === 'strategies' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Gerenciar Estratégias</h2>

                {/* Create Form */}
                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <h3 className="font-bold text-lg">Nova Estratégia</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Título</Label>
                      <Input
                        value={newStrategy.title}
                        onChange={(e) =>
                          setNewStrategy({ ...newStrategy, title: e.target.value })
                        }
                        placeholder="Ex: Curso de Emagrecimento"
                      />
                    </div>

                    <div>
                      <Label>Categoria</Label>
                      <Input
                        value={newStrategy.category}
                        onChange={(e) =>
                          setNewStrategy({ ...newStrategy, category: e.target.value })
                        }
                        placeholder="Ex: Saúde"
                      />
                    </div>

                    <div>
                      <Label>País</Label>
                      <Input
                        value={newStrategy.country}
                        onChange={(e) =>
                          setNewStrategy({ ...newStrategy, country: e.target.value })
                        }
                        placeholder="Ex: Brasil"
                      />
                    </div>

                    <div>
                      <Label>Plataformas (separadas por vírgula)</Label>
                      <Input
                        value={newStrategy.platforms}
                        onChange={(e) =>
                          setNewStrategy({ ...newStrategy, platforms: e.target.value })
                        }
                        placeholder="Ex: YouTube, Instagram, Facebook"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Descrição</Label>
                    <Textarea
                      value={newStrategy.description}
                      onChange={(e) =>
                        setNewStrategy({ ...newStrategy, description: e.target.value })
                      }
                      placeholder="Descrição curta"
                      rows={2}
                    />
                  </div>

                  <div>
                    <Label>Copy de Marketing</Label>
                    <Textarea
                      value={newStrategy.marketing_copy}
                      onChange={(e) =>
                        setNewStrategy({ ...newStrategy, marketing_copy: e.target.value })
                      }
                      placeholder="Estratégia de copywriting utilizada"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Estratégia de Funil</Label>
                    <Textarea
                      value={newStrategy.funnel_strategy}
                      onChange={(e) =>
                        setNewStrategy({ ...newStrategy, funnel_strategy: e.target.value })
                      }
                      placeholder="Descrição do funil de vendas"
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="trending"
                      checked={newStrategy.is_trending}
                      onChange={(e) =>
                        setNewStrategy({ ...newStrategy, is_trending: e.target.checked })
                      }
                      className="w-4 h-4"
                    />
                    <Label htmlFor="trending">Marcar como trending</Label>
                  </div>

                  <Button
                    onClick={createStrategy}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Estratégia
                  </Button>
                </div>

                {/* List */}
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Estratégias Existentes ({strategies.length})</h3>
                  {strategies.map((strategy) => (
                    <div
                      key={strategy.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 flex items-start justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold">{strategy.title}</h4>
                          {strategy.is_trending && (
                            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">
                              TRENDING
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{strategy.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{strategy.category}</span>
                          <span>{strategy.country}</span>
                          <span>{strategy.views} views</span>
                        </div>
                      </div>
                      <Button
                        onClick={() => deleteStrategy(strategy.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Announcements Tab */}
            {activeTab === 'announcements' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Gerenciar Avisos</h2>

                {/* Create Form */}
                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                  <h3 className="font-bold text-lg">Novo Aviso</h3>

                  <div>
                    <Label>Título</Label>
                    <Input
                      value={newAnnouncement.title}
                      onChange={(e) =>
                        setNewAnnouncement({ ...newAnnouncement, title: e.target.value })
                      }
                      placeholder="Ex: Nova funcionalidade disponível"
                    />
                  </div>

                  <div>
                    <Label>Mensagem</Label>
                    <Textarea
                      value={newAnnouncement.message}
                      onChange={(e) =>
                        setNewAnnouncement({ ...newAnnouncement, message: e.target.value })
                      }
                      placeholder="Conteúdo do aviso"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Tipo</Label>
                    <select
                      value={newAnnouncement.type}
                      onChange={(e) =>
                        setNewAnnouncement({
                          ...newAnnouncement,
                          type: e.target.value as any,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="info">Info</option>
                      <option value="success">Sucesso</option>
                      <option value="warning">Aviso</option>
                      <option value="error">Erro</option>
                    </select>
                  </div>

                  <Button
                    onClick={createAnnouncement}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Aviso
                  </Button>
                </div>

                {/* List */}
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Avisos Existentes ({announcements.length})</h3>
                  {announcements.map((announcement) => (
                    <div
                      key={announcement.id}
                      className={`border rounded-lg p-4 ${
                        announcement.is_active ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-300 opacity-60'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold">{announcement.title}</h4>
                            <span
                              className={`text-xs px-2 py-0.5 rounded ${
                                announcement.type === 'info'
                                  ? 'bg-blue-100 text-blue-700'
                                  : announcement.type === 'success'
                                  ? 'bg-green-100 text-green-700'
                                  : announcement.type === 'warning'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {announcement.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{announcement.message}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() =>
                              toggleAnnouncement(announcement.id, announcement.is_active)
                            }
                            variant="ghost"
                            size="sm"
                          >
                            {announcement.is_active ? 'Desativar' : 'Ativar'}
                          </Button>
                          <Button
                            onClick={() => deleteAnnouncement(announcement.id)}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
