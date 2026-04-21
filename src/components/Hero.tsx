import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] mt-20 grid grid-cols-1 md:grid-cols-[80px_1.2fr_0.8fr] border-b border-editorial-ink/10 overflow-hidden">
      {/* Side Rail */}
      <aside className="hidden md:flex border-r border-editorial-ink/5 items-center justify-center p-4">
        <div className="vertical-text uppercase-label opacity-40">Infraestrutura Certificada • 2024</div>
      </aside>

      {/* Main Content Pane */}
      <div className="p-10 md:p-20 border-r border-editorial-ink/5 flex flex-col justify-between">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
          <p className="uppercase-label text-blue-600 opacity-100 mb-6 tracking-[0.3em]">Hospedagem Premium</p>
          <h1 className="editorial-serif text-6xl md:text-8xl font-medium tracking-tight mb-12 leading-[0.95]">
            Onde suas <br />ideias criam <br /><i className="font-light italic">raízes.</i>
          </h1>
          
          <p className="text-editorial-ink/70 text-xl max-w-xl mb-12 leading-relaxed font-light">
            Oferecemos mais do que espaço em disco. Entregamos uma fundação digital sólida para marcas que não aceitam compromissos com performance ou segurança.
          </p>

          <div className="flex flex-wrap gap-6">
            <button className="bg-editorial-ink text-editorial-bg px-10 py-5 rounded-[2px] font-bold uppercase text-xs tracking-widest hover:bg-black transition-all flex items-center gap-3">
              Explorar Planos
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="px-10 py-5 rounded-[2px] font-bold uppercase text-xs tracking-widest border border-editorial-ink/20 hover:bg-editorial-ink hover:text-editorial-bg transition-all">
              Ver Projetos
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-12 mt-20 pt-12 border-t border-editorial-ink/10">
          <div>
            <p className="uppercase-label mb-2">Velocidade</p>
            <p className="text-sm text-editorial-ink/60 leading-relaxed font-light">Armazenamento NVMe Gen4 com latência reduzida em 60%.</p>
          </div>
          <div>
            <p className="uppercase-label mb-2">Uptime</p>
            <p className="text-sm text-editorial-ink/60 leading-relaxed font-light">SLA garantido de 99.9% com redundância geográfica total.</p>
          </div>
        </div>
      </div>

      {/* Right Content Pane (Sub-info or decorative) */}
      <div className="hidden lg:flex bg-editorial-ink text-editorial-bg p-20 flex-col justify-between">
         <div className="space-y-12">
            <p className="uppercase-label text-white/50">Consultoria Técnica</p>
            <h2 className="editorial-serif text-4xl leading-tight">Precisa de um setup especializado?</h2>
            <p className="text-white/60 leading-relaxed font-light">Nossos engenheiros estão prontos para desenhar sua arquitetura sob demanda, otimizada para o seu stack.</p>
         </div>

         <div className="mt-auto pt-12 border-t border-white/10">
            <button className="w-full py-5 bg-white text-editorial-ink uppercase text-[11px] font-bold tracking-[0.2em] rounded-[2px] hover:invert transition-all">
              Falar com Especialista
            </button>
         </div>
      </div>
    </section>
  );
}

import { Server } from 'lucide-react';
