import { motion } from 'framer-motion';
import { ShieldCheck, Target, Zap, AlertTriangle } from 'lucide-react';

export default function SolutionSection() {
  return (
    <section className="py-24 px-6 relative bg-dark overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Grid Técnica de Fundo */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(57,255,20,0.05),transparent_50%)] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Lado Esquerdo: Visual Técnico */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(57,255,20,0.1)]">
              <img 
                src="/solution-visual.png" 
                alt="Contrato Blindado Blueprint" 
                className="w-full h-auto object-cover"
              />
              {/* Overlay de Scan */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/10 to-transparent h-full w-full animate-pulse pointer-events-none" />
            </div>
            
            {/* Tags Flutuantes Técnicas */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-dark border border-neon-purple p-4 rounded-2xl shadow-2xl z-20"
            >
              <div className="flex items-center space-x-3">
                <ShieldCheck className="text-neon-purple w-6 h-6" />
                <span className="text-white font-bold text-xs uppercase tracking-widest">Proteção Ativa</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-dark border border-neon-green p-4 rounded-2xl shadow-2xl z-20"
            >
              <div className="flex items-center space-x-3">
                <Target className="text-neon-green w-6 h-6" />
                <span className="text-white font-bold text-xs uppercase tracking-widest">Foco no Lucro</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Lado Direito: Conteúdo Estruturado */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-neon-green font-bold tracking-widest uppercase text-xs mb-3 block">O Método Jéssica</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
              A Engenharia por trás do <span className="text-neon-purple">Contrato Blindado</span>
            </h2>

            <div className="space-y-8">
              <div className="relative pl-8 border-l-2 border-neon-green/30">
                <p className="text-xl text-white/90 leading-relaxed font-medium">
                  Não é um PDF genérico baixado no Google. Este documento nasceu no <span className="text-neon-green">campo de batalha</span>.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-neon-purple/20 p-2 rounded-lg">
                    <Zap className="w-5 h-5 text-neon-purple" />
                  </div>
                  <p className="text-white/70 text-lg">
                    Estrutura exata para garantir que cada projeto tenha <span className="text-white font-bold">início, meio e fim</span> sem loops infinitos.
                  </p>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-neon-green/20 p-2 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-neon-green" />
                  </div>
                  <p className="text-white/70 text-lg">
                    Cláusulas de <span className="text-white font-bold">pagamento garantido</span> e limites de alterações claros para proteger o seu tempo.
                  </p>
                </div>
              </div>

              {/* Bloco de Valor Anchor */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-neon-purple/20 to-transparent border border-neon-purple/30 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-3 bg-neon-purple/30 rounded-bl-2xl">
                  <AlertTriangle className="w-5 h-5 text-neon-purple" />
                </div>
                <h4 className="text-neon-purple font-black uppercase tracking-widest text-sm mb-2">Investimento Real</h4>
                <p className="text-white/80 text-base italic leading-snug">
                  Este documento foi estruturado com apoio jurídico especializado, custando originalmente mais de <span className="text-white font-bold underline decoration-neon-green">R$ 1.000,00</span>. 
                </p>
                <div className="mt-4 flex items-center space-x-2">
                  <div className="h-[2px] w-8 bg-neon-green"></div>
                  <span className="text-neon-green font-bold text-xs uppercase">Hoje disponível por uma fração deste valor</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
