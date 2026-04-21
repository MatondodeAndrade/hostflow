import { motion } from 'motion/react';
import { Server, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-20 px-10 bg-editorial-bg border-b border-editorial-ink/5">
      <div className="flex items-center gap-2 cursor-pointer group">
        <span className="editorial-serif font-bold text-2xl tracking-tighter">HOST<span className="font-light italic">FLO</span></span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-10">
        {['Serviços', 'Planos', 'Tecnologia', 'Suporte'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="uppercase-label hover:opacity-100 transition-opacity"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <button className="hidden md:block uppercase-label hover:opacity-100 transition-opacity font-bold">
          Login
        </button>
        <button className="bg-editorial-ink text-editorial-bg px-6 py-2.5 rounded-[2px] text-[11px] font-bold uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-sm">
          Começar
        </button>
        
        {/* Mobile Menu Trigger */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-20 left-0 right-0 bg-editorial-bg border-b border-editorial-ink/10 p-10 flex flex-col gap-8 md:hidden z-40 shadow-2xl"
        >
          {['Serviços', 'Planos', 'Tecnologia', 'Suporte'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="editorial-serif text-3xl hover:italic transition-all"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="divider my-4" />
          <button className="w-full text-left uppercase-label font-bold">Entrar</button>
          <button className="w-full py-4 bg-editorial-ink text-editorial-bg uppercase text-xs tracking-widest font-bold">Começar Agora</button>
        </motion.div>
      )}
    </nav>
  );
}
