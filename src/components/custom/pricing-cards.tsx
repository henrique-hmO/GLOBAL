'use client'

import { Button } from '@/components/ui/button'
import { Check, Zap, Crown, Rocket } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: 'Start',
    price: 'R$ 97',
    period: '/mês',
    icon: Rocket,
    description: 'Perfeito para começar',
    features: [
      '5 estratégias completas/mês',
      'Renovação automática mensal',
      'Acesso a produtos em alta',
      'Análise de marketing',
      'Suporte prioritário',
    ],
    cta: 'Começar Agora',
    popular: false,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Growth',
    price: 'R$ 350',
    period: '/mês',
    icon: Zap,
    description: 'Para quem quer escalar',
    features: [
      '10 estratégias completas/mês',
      '10 usos Scale Gen/mês',
      '10 clonagens de ofertas/mês',
      'Automação premium',
      'Análise de concorrentes',
      'Suporte VIP',
    ],
    cta: 'Escalar Agora',
    popular: true,
    gradient: 'from-indigo-600 to-pink-600',
  },
  {
    name: 'Pro',
    price: 'R$ 500',
    period: '/mês',
    icon: Crown,
    description: 'Domínio total do mercado',
    features: [
      'Estratégias ILIMITADAS',
      'Scale Gen ILIMITADO',
      'Clonagem ILIMITADA',
      'IA de escalonamento avançada',
      'Insights de mercado global',
      'Suporte 24/7 dedicado',
      'Acesso antecipado a features',
    ],
    cta: 'Dominar Mercado',
    popular: false,
    gradient: 'from-yellow-500 to-orange-600',
  },
]

export function PricingCards() {
  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
      {plans.map((plan) => {
        const Icon = plan.icon
        return (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-8 ${
              plan.popular
                ? 'bg-gradient-to-br from-indigo-50 to-pink-50 border-2 border-indigo-600 shadow-2xl scale-105'
                : 'bg-white border border-gray-200 shadow-lg'
            } transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  MAIS POPULAR
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <div
                className={`inline-flex p-3 rounded-full bg-gradient-to-r ${plan.gradient} mb-4`}
              >
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-600">{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/register" className="block">
              <Button
                className={`w-full ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700'
                    : `bg-gradient-to-r ${plan.gradient}`
                } text-white font-semibold py-6 text-lg`}
              >
                {plan.cta}
              </Button>
            </Link>
          </div>
        )
      })}
    </div>
  )
}
