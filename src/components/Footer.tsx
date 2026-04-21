import { Server, Instagram, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-editorial-bg border-t border-editorial-ink/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <span className="editorial-serif font-bold text-2xl tracking-tighter">HOST<span className="font-light italic">FLO</span></span>
            </div>
            <p className="text-editorial-ink/50 text-sm leading-relaxed mb-10 font-light">
              Liderando o futuro da infraestrutura digital com uma fundação sólida e estética refinada.
            </p>
            <div className="flex items-center gap-6">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-editorial-ink/30 hover:text-editorial-ink transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="uppercase-label mb-8">Soluções</p>
            <ul className="space-y-4 text-[13px] text-editorial-ink/60 font-light">
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Cloud Premium</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">VPS Dedicado</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Storage Elite</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Segurança L7</a></li>
            </ul>
          </div>

          <div>
            <p className="uppercase-label mb-8">Corporativo</p>
            <ul className="space-y-4 text-[13px] text-editorial-ink/60 font-light">
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Manifesto</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Rede Global</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Press Kit</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Carreiras</a></li>
            </ul>
          </div>

          <div>
            <p className="uppercase-label mb-8">Suporte</p>
            <ul className="space-y-4 text-[13px] text-editorial-ink/60 font-light">
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Documentação</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">System Status</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Contrato SLA</a></li>
              <li><a href="#" className="hover:text-editorial-ink hover:italic transition-all">Políticas</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-editorial-ink/10 pt-12 text-[10px] text-editorial-ink/30 tracking-[0.2em] uppercase font-bold">
          <div>© 2024 HOSTFLO INFRASTRUCTURE.</div>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-editorial-ink">Termos</a>
            <a href="#" className="hover:text-editorial-ink">Privacidade</a>
            <a href="#" className="hover:text-editorial-ink">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
