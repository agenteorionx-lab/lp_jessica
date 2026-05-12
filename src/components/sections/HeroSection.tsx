import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center px-6 md:px-20 relative z-10 bg-dark overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-neon-purple/2 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-neon-green/2 blur-[120px] pointer-events-none" />
      
      {/* Logo no Topo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-6 left-6 md:top-10 md:left-10 z-50"
      >
        <img src="/logo-white.png" alt="Logo" className="h-8 md:h-12 w-auto" />
      </motion.div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Coluna Esquerda: Texto */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <span className="inline-block text-neon-green font-bold tracking-[0.2em] uppercase text-sm mb-4 border-l-2 border-neon-green pl-4">
            O Poder da Segurança
          </span>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-light mb-6 leading-[1.1] uppercase tracking-tighter">
            Proteja seu lucro e sua <br />
            <span className="text-neon-purple">sanidade mental</span> com o contrato que transforma <br />
            <span className="text-neon-green">autoridade profissional.</span>
          </h1>
          <p className="text-sm md:text-base text-light/70 mb-10 max-w-lg leading-relaxed">
            O modelo de contrato de Identidade Visual, revisado juridicamente e testado em projetos reais, pronto para você aplicar hoje e nunca mais ser refém de clientes indecisos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(57, 255, 20, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-neon-green text-dark font-black py-4 px-8 rounded-sm text-sm md:text-base tracking-widest transition-all neon-glow-green uppercase"
            >
              QUERO MEU CONTRATO AGORA
            </motion.button>
          </div>
        </motion.div>

        {/* Coluna Direita: Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative order-first lg:order-last"
        >
          <div className="relative z-10 w-full max-w-[300px] md:max-w-[500px] lg:max-w-[600px] mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-green rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="/hero-visual.png" 
              alt="Mascote Foca 3D e Contrato Neon" 
              className="relative rounded-lg shadow-2xl w-full h-auto object-cover border border-white/10"
            />
          </div>
          
          {/* Elementos flutuantes abstratos */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-20 h-20 bg-neon-purple/20 rounded-full blur-2xl"
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 w-32 h-32 bg-neon-green/10 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
