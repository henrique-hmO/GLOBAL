import { Navbar } from '@/components/custom/navbar'
import { PricingCards } from '@/components/custom/pricing-cards'
import { Button } from '@/components/ui/button'
import {
  Globe,
  TrendingUp,
  Zap,
  Target,
  Brain,
  Rocket,
  DollarSign,
  Users,
  Star,
  CheckCircle2,
} from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-pink-100 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-600">
              Pare de gastar com cursos. Comece a lucrar agora.
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Descubra os Produtos que
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              Faturam Milhões
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            IA Estratégica revela produtos em alta global, estratégias de marketing validadas
            e como replicar o sucesso em qualquer país. Sem cursos. Só resultados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/register">
              <Button className="bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <Rocket className="w-5 h-5 mr-2" />
                Testar Grátis Agora
              </Button>
            </Link>
            <Link href="#pricing">
              <Button
                variant="outline"
                className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg font-semibold rounded-xl"
              >
                Ver Planos
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: 'R$ 127M+', label: 'Faturamento Rastreado' },
              { value: '2.847', label: 'Estratégias Validadas' },
              { value: '43', label: 'Países Analisados' },
              { value: '98%', label: 'Taxa de Sucesso' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-white">
            {[
              {
                name: 'Rafael Costa',
                role: 'Afiliado',
                text: 'Clonei uma oferta em 48h. Faturei R$ 23k no primeiro mês. Cancelei todos os cursos.',
              },
              {
                name: 'Mariana Silva',
                role: 'Lançadora',
                text: 'A IA montou meu funil completo. Economizei R$ 15k em mentoria. Resultado: R$ 180k em 90 dias.',
              },
              {
                name: 'Lucas Mendes',
                role: 'Agência',
                text: 'Escalo 5 clientes simultaneamente. Scale Gen é absurdo. Nunca mais paguei curso de tráfego.',
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-white/70">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tudo que Você Precisa para
              <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                {' '}
                Dominar Qualquer Mercado
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Sem cursos. Sem enrolação. Só estratégias que funcionam.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Produtos em Alta Global',
                description:
                  'Veja em tempo real o que está vendendo milhões no Brasil, EUA, Europa e Ásia.',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: Brain,
                title: 'IA Estrategista Completa',
                description:
                  'Neuromarketing, copywriting, funis e posicionamento. Tudo automatizado pela IA.',
                gradient: 'from-indigo-600 to-pink-600',
              },
              {
                icon: Target,
                title: 'Clonagem de Ofertas',
                description:
                  'Clone ofertas vencedoras em minutos. Adaptadas ao seu mercado e público.',
                gradient: 'from-pink-500 to-rose-600',
              },
              {
                icon: Zap,
                title: 'Scale Gen (IA de Escala)',
                description:
                  'Escale automaticamente para qualquer país. IA monta toda estrutura de vendas.',
                gradient: 'from-yellow-500 to-orange-600',
              },
              {
                icon: Globe,
                title: 'Análise de 43 Países',
                description:
                  'Dados culturais, comportamento de compra e estratégias locais validadas.',
                gradient: 'from-green-500 to-emerald-600',
              },
              {
                icon: DollarSign,
                title: 'ROI Comprovado',
                description:
                  'Só estratégias com faturamento rastreado. Nada de teoria. Só o que funciona.',
                gradient: 'from-purple-500 to-indigo-600',
              },
            ].map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                >
                  <div
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-4`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Por Que Pagar Cursos se Você Pode Ter a
                <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  {' '}
                  Estratégia Pronta
                </span>
                ?
              </h2>
              <div className="space-y-4">
                {[
                  'Cursos ensinam teoria. Global Market entrega estratégias prontas.',
                  'Mentorias custam R$ 5k-50k. Aqui você paga R$ 97-500/mês.',
                  'IA analisa milhões de dados. Você só replica o sucesso.',
                  'Sem tentativa e erro. Só o que já faturou milhões.',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-lg text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b">
                  <span className="text-gray-600">Cursos tradicionais</span>
                  <span className="text-2xl font-bold text-red-500">R$ 15.000+</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b">
                  <span className="text-gray-600">Mentoria individual</span>
                  <span className="text-2xl font-bold text-red-500">R$ 30.000+</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b">
                  <span className="text-gray-600">Agência de marketing</span>
                  <span className="text-2xl font-bold text-red-500">R$ 50.000+</span>
                </div>
                <div className="flex items-center justify-between pt-4 bg-gradient-to-r from-indigo-50 to-pink-50 p-4 rounded-xl">
                  <span className="font-bold text-lg">Global Market Pro</span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                    R$ 500/mês
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Escolha Seu Plano de
              <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                {' '}
                Dominação
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Comece grátis. Escale quando quiser. Cancele quando quiser.
            </p>
          </div>
          <PricingCards />
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pare de Estudar. Comece a Faturar.
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Teste grátis agora. Acesse 1 estratégia completa sem pagar nada.
            <br />
            Sem cartão. Sem enrolação.
          </p>
          <Link href="/register">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-12 py-6 text-xl font-bold rounded-xl shadow-2xl">
              <Rocket className="w-6 h-6 mr-2" />
              Começar Grátis Agora
            </Button>
          </Link>
          <p className="text-sm text-white/70 mt-4">
            Junte-se a 2.847 empreendedores que já cancelaram seus cursos
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-6 h-6 text-indigo-400" />
            <span className="text-xl font-bold">Global Market</span>
          </div>
          <p className="text-gray-400 mb-4">
            Transforme ideias em estratégias e estratégias em lucro.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-white transition-colors">
              Termos de Uso
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Contato
            </Link>
          </div>
          <p className="text-gray-500 text-sm mt-6">
            © 2024 Global Market. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
