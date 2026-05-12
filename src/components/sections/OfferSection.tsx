import { motion } from 'framer-motion';
import { Gift, FileText, CheckSquare, Layers, Wand2, ShieldCheck, Zap, Lock } from 'lucide-react';

const offers = [
  { icon: <FileText className="w-6 h-6 text-neon-green" />, title: 'O CONTRATO MESTRE', desc: 'Arquivo editável (Word/Google Docs) para Identidade Visual.', color: 'neon-green' },
  { icon: <CheckSquare className="w-6 h-6 text-neon-purple" />, title: 'GUIA "COMO PREENCHER"', desc: 'Não tenha dúvidas sobre nenhuma cláusula estratégica.', color: 'neon-purple' },
  { icon: <CheckSquare className="w-6 h-6 text-neon-green" />, title: 'CHECKLIST DE ONBOARDING', desc: 'O passo a passo para o cliente assinar rápido e sem atrito.', color: 'neon-green' },
  { icon: <Layers className="w-6 h-6 text-neon-purple" />, title: 'CLÁUSULAS EXTRAS', desc: 'Adapte o contrato para Social Media ou Web Design.', color: 'neon-purple' },
  { icon: <Wand2 className="w-6 h-6 text-neon-green" />, title: 'PLATAFORMA DE CONVERSÃO', desc: 'Acesso bônus para converter arquivos e inserir marca d’água.', color: 'neon-green' },
];

export default function OfferSection() {
  return (
    <section className="py-16 px-6 relative bg-dark overflow-hidden min-h-screen flex flex-col items-center justify-center">
      {/* Background Decorativo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(57,255,20,0.04),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-3xl w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)]"
        >
          {/* Header da Oferta - Mais Compacto */}
          <div className="bg-gradient-to-r from-neon-green/15 to-neon-purple/15 p-6 md:p-8 text-center border-b border-white/5">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-1 uppercase tracking-tighter leading-none">
              O QUE VOCÊ VAI RECEBER
            </h2>
            <p className="text-neon-purple font-black uppercase tracking-[0.2em] text-xs md:text-sm">
              (Oferta Irresistível)
            </p>
          </div>

          <div className="p-5 md:p-8 space-y-3">
            {offers.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center space-x-4 bg-white/[0.02] p-4 rounded-xl border border-white/5 group hover:bg-white/[0.04] transition-all"
              >
                <div className={`p-2 rounded-lg bg-dark border ${item.color === 'neon-green' ? 'border-neon-green/30' : 'border-neon-purple/30'}`}>
                  {/* Ícones menores */}
                  {index === 0 && <FileText className="w-5 h-5 text-neon-green" />}
                  {index === 1 && <CheckSquare className="w-5 h-5 text-neon-purple" />}
                  {index === 2 && <CheckSquare className="w-5 h-5 text-neon-green" />}
                  {index === 3 && <Layers className="w-5 h-5 text-neon-purple" />}
                  {index === 4 && <Wand2 className="w-5 h-5 text-neon-green" />}
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-tight text-sm md:text-base">{item.title}</h4>
                  <p className="text-white/40 text-xs">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Bloco de Preço - Reduzido */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 p-6 rounded-2xl bg-white/5 border-2 border-neon-green/40 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green to-neon-purple" />
              
              <p className="text-white/30 line-through text-lg mb-0">De R$ 60,00</p>
              <div className="flex flex-col items-center mb-4">
                <span className="text-white/50 text-[10px] uppercase font-bold tracking-widest">Por apenas</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-xl font-bold text-white">R$</span>
                  <span className="text-5xl md:text-7xl font-black text-neon-green tracking-tighter">19,90</span>
                </div>
                <span className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0">Pagamento Único • Acesso Vitalício</span>
              </div>

              {/* Botão de Checkout - Mais Compacto */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-neon-green text-dark font-black text-lg md:text-xl py-4 rounded-xl uppercase tracking-tighter shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-[0_0_40px_rgba(57,255,20,0.5)] transition-all mb-6 relative group overflow-hidden"
              >
                <span className="relative z-10">EU QUERO MEU CONTRATO AGORA</span>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
              </motion.button>

              {/* Garantias e Trust - Compacto */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5">
                <div className="flex flex-col items-center justify-center text-center">
                  <ShieldCheck className="w-4 h-4 text-neon-green mb-1" />
                  <span className="text-[8px] text-white/40 font-bold uppercase tracking-tighter leading-none">7 Dias de<br/>Garantia</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <Zap className="w-4 h-4 text-neon-green mb-1" />
                  <span className="text-[8px] text-white/40 font-bold uppercase tracking-tighter leading-none">Entrega<br/>Imediata</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <Lock className="w-4 h-4 text-neon-green mb-1" />
                  <span className="text-[8px] text-white/40 font-bold uppercase tracking-tighter leading-none">Pagamento<br/>Seguro</span>
                </div>
              </div>
            </motion.div>

            {/* Logos de Pagamento - Cores Ativadas */}
            <div className="flex justify-center items-center space-x-3 pb-2">
              <img src="https://logodownload.org/wp-content/uploads/2016/10/visa-logo-1.png" alt="Visa" className="h-3" />
              <img src="https://logodownload.org/wp-content/uploads/2014/07/mastercard-logo-7.png" alt="Mastercard" className="h-4" />
              <img src="https://logodownload.org/wp-content/uploads/2020/02/pix-logo-1.png" alt="Pix" className="h-3" />
            </div>
          </div>
        </motion.div>

        {/* Aviso de Confiança Final */}
        <p className="text-center mt-8 text-white/30 text-xs font-bold uppercase tracking-[0.2em]">
          Ambiente 100% Seguro e Criptografado
        </p>
      </div>
    </section>
  );
}
