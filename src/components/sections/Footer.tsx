import { motion } from 'framer-motion';
import { Mail, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full relative z-10 flex flex-col items-center pt-24 pb-12 px-6 bg-dark">
      
      {/* CTA Final */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl w-full text-center mb-32"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-light mb-10">
          "Um contrato ruim te dá dor de cabeça. <span className="text-neon-green">Um contrato bom te dá liberdade para criar.</span>"
        </h2>
        
        <motion.button 
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(98, 208, 89, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-neon-green text-dark font-extrabold py-5 px-12 rounded-full text-xl shadow-[0_0_20px_rgba(98,208,89,0.4)] transition-all uppercase tracking-wide"
        >
          QUERO MEU CONTRATO PROFISSIONAL AGORA
        </motion.button>
      </motion.div>

      {/* Footer Info */}
      <div className="max-w-6xl w-full glass-panel p-10 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-12 text-light/70 text-sm">
        
        {/* Logo & Copyright */}
        <div className="flex flex-col items-start">
          <div className="mb-6">
            <img src="/logo-white.png" alt="Foca no Sonho Logo" className="h-16 w-auto object-contain" />
          </div>
          <p className="font-semibold text-light mb-2">Foca no Sonho Design © 2026</p>
          <p>Todos os direitos reservados.</p>
        </div>

        {/* Contato */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-neon-purple font-bold text-base uppercase tracking-wider mb-2">Contato</h4>
          <a href="mailto:contato@focanosonhodesign.com.br" className="flex items-center space-x-3 hover:text-neon-green transition-colors">
            <Mail className="w-5 h-5" />
            <span>contato@focanosonhodesign.com.br</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:text-neon-green transition-colors">
            <Phone className="w-5 h-5" />
            <span>(XX) 9XXXX-XXXX</span>
          </a>
          <a href="https://instagram.com/focanosonhodesign" target="_blank" rel="noreferrer" className="flex items-center space-x-3 hover:text-neon-green transition-colors">
            <span className="w-5 h-5 font-bold">IG</span>
            <span>@focanosonhodesign</span>
          </a>
        </div>

        {/* Legal */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-neon-purple font-bold text-base uppercase tracking-wider mb-2">Informações Legais</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-neon-green transition-colors underline">Termos de Uso</a>
            <a href="#" className="hover:text-neon-green transition-colors underline">Políticas de Privacidade</a>
          </div>
          <p>CNPJ: XX.XXX.XXX/0001-XX</p>
          
          <div className="mt-4 p-4 bg-dark/50 rounded-xl border border-light/10 text-xs text-light/50 flex items-start space-x-3">
            <ShieldCheck className="w-6 h-6 text-neon-purple flex-shrink-0" />
            <p>
              Aviso Legal: Os resultados podem variar de profissional para profissional. Este contrato é um modelo base testado no mercado de design e revisado juridicamente. Não substitui a necessidade de uma consultoria jurídica personalizada caso você tenha especificidades muito complexas.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
