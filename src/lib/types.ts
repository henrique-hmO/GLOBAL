export type PlanType = 'free' | 'start' | 'growth' | 'pro'

export type PlanLimits = {
  strategies: number
  scaleUses: number
  cloneUses: number
  price: number
  features: string[]
}

export const PLAN_LIMITS: Record<PlanType, PlanLimits> = {
  free: {
    strategies: 1,
    scaleUses: 0,
    cloneUses: 0,
    price: 0,
    features: ['1 estratégia grátis', 'Acesso limitado'],
  },
  start: {
    strategies: 5,
    scaleUses: 0,
    cloneUses: 0,
    price: 97,
    features: [
      '5 estratégias completas/mês',
      'Renovação mensal',
      'Suporte prioritário',
    ],
  },
  growth: {
    strategies: 10,
    scaleUses: 10,
    cloneUses: 10,
    price: 350,
    features: [
      '10 estratégias completas/mês',
      '10 usos de Scale Gen/mês',
      '10 clonagens/mês',
      'Automação premium',
      'Suporte VIP',
    ],
  },
  pro: {
    strategies: -1, // ilimitado
    scaleUses: -1,
    cloneUses: -1,
    price: 500,
    features: [
      'Estratégias ILIMITADAS',
      'Scale Gen ILIMITADO',
      'Clonagem ILIMITADA',
      'Insights avançados',
      'Suporte 24/7',
      'Acesso antecipado a novidades',
    ],
  },
}

export function canAccessFeature(
  plan: PlanType,
  feature: 'strategy' | 'scale' | 'clone',
  currentUsage: number
): boolean {
  const limits = PLAN_LIMITS[plan]

  switch (feature) {
    case 'strategy':
      return limits.strategies === -1 || currentUsage < limits.strategies
    case 'scale':
      return limits.scaleUses === -1 || currentUsage < limits.scaleUses
    case 'clone':
      return limits.cloneUses === -1 || currentUsage < limits.cloneUses
    default:
      return false
  }
}
