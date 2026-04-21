import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Essencial',
    price: '19',
    description: 'Ideal para blogs e portfólios pessoais.',
    features: ['1 Site', '10GB SSD NVMe', 'Email Ilimitado', 'SSL Grátis', 'Suporte Ticket']
  },
  {
    name: 'Profissional',
    price: '49',
    description: 'Melhor custo-benefício para negócios em crescimento.',
    popular: true,
    features: ['Ilimitados Sites', '50GB SSD NVMe', 'Email Ilimitado', 'SSL Grátis', 'Suporte 24/7 Chat', 'Backup Diário']
  },
  {
    name: 'Enterprise',
    price: '129',
    description: 'Performance máxima e infraestrutura dedicada.',
    features: ['Ilimitados Sites', 'Ilimitado Cloud Storage', 'Rede de 10Gbps', 'IP Dedicado', 'Gerente de Conta', 'SLA 99.99%']
  }
];

export default function Pricing() {
  return (
    <section id="planos" className="py-24 border-b border-editorial-ink/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <p className="uppercase-label text-blue-600 mb-4 opacity-100 italic">Estrutura de Custos</p>
          <h2 className="editorial-serif text-4xl md:text-5xl font-medium tracking-tight">Planos Transparentes</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-0 border-t border-editorial-ink/10">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`p-12 border-b lg:border-b-0 lg:border-r border-editorial-ink/10 flex flex-col group transition-all ${
                plan.popular ? 'bg-editorial-ink text-editorial-bg' : ''
              }`}
            >
              {plan.popular && (
                <div className="uppercase-label text-white/50 mb-8 tracking-[0.3em]">
                  Mais Escolhido
                </div>
              )}
              <h3 className="editorial-serif text-3xl font-medium mb-2">{plan.name}</h3>
              <p className={`text-sm mb-10 font-light ${plan.popular ? 'text-white/60' : 'text-white/40'}`}>
                {plan.description}
              </p>
              
              <div className="mb-12 items-baseline gap-2 flex">
                <span className="editorial-serif text-4xl font-medium tracking-tighter">R$ {plan.price}</span>
                <span className={plan.popular ? 'text-white/30' : 'text-white/20'}>/mês</span>
              </div>

              <div className="flex-1 space-y-5 mb-12">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-4">
                    <Check className={`w-4 h-4 ${plan.popular ? 'text-white/40' : 'text-editorial-ink/20'}`} />
                    <span className={`text-sm font-light ${plan.popular ? 'text-white/80' : 'text-editorial-ink/70'}`}>{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-[2px] font-bold uppercase text-[11px] tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] ${
                plan.popular 
                  ? 'bg-white text-editorial-ink' 
                  : 'bg-editorial-ink text-editorial-bg'
              }`}>
                Selecionar Plano
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
