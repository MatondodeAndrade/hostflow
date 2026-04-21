import { motion } from 'motion/react';
import { Cpu, Lock, Network, Headphones, Code, BarChart } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'Processamento de Ponta',
    description: 'Processadores Intel Xeon e AMD EPYC de última geração configurados para máxima performance.'
  },
  {
    icon: Lock,
    title: 'Segurança Total',
    description: 'Certificados SSL gratuitos, backups diários e firewall avançado para proteger seus dados.'
  },
  {
    icon: Network,
    title: 'Rede Anycast',
    description: 'Distribuímos seu conteúdo através de uma malha global de servidores para atingir seus usuários instantaneamente.'
  },
  {
    icon: Headphones,
    title: 'Suporte 24/7',
    description: 'Time de especialistas prontos para ajudar via chat, ticket ou telefone em qualquer horário.'
  },
  {
    icon: Code,
    title: 'Foco no Dev',
    description: 'Integração nativa com Git, Node.js, Python, PHP e instâncias SSH completas em todos os planos.'
  },
  {
    icon: BarChart,
    title: 'Painel Intuitivo',
    description: 'Gerencie domínios, e-mails e bases de dados em uma interface moderna e simplificada.'
  }
];

export default function Features() {
  return (
    <section id="serviços" className="py-24 border-b border-editorial-ink/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <p className="uppercase-label text-blue-600 mb-4 opacity-100 italic">Excelência Técnica</p>
          <h2 className="editorial-serif text-4xl md:text-5xl font-medium tracking-tight">Arquitetura de Próxima Geração</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-editorial-ink/10">
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-10 border-r border-b border-editorial-ink/10 group transition-all hover:bg-editorial-ink/5"
            >
              <div className="mb-8 opacity-40 group-hover:opacity-100 transition-opacity">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="editorial-serif text-2xl font-medium mb-4 italic group-hover:not-italic transition-all">{feature.title}</h3>
              <p className="text-editorial-ink/60 leading-relaxed font-light text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
