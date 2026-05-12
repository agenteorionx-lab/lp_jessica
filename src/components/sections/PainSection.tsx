import { motion } from 'framer-motion';
import { RefreshCw, Ghost, Banknote, TrendingDown, AlertCircle } from 'lucide-react';

const painPoints = [
  { icon: <RefreshCw className="w-8 h-8 text-dark" />, title: 'Ciclo Infinito', text: 'O cliente pede "só mais um ajustezinho" pela décima vez.' },
  { icon: <Ghost className="w-8 h-8 text-dark" />, title: 'O Fantasma', text: 'O projeto começa com tudo, mas o cliente "some" na hora da aprovação final.' },
  { icon: <Banknote className="w-8 h-8 text-dark" />, title: 'Medo de Cobrar', text: 'Você tem medo de cobrar o valor justo por não se sentir "protegido".' },
  { icon: <TrendingDown className="w-8 h-8 text-dark" />, title: 'Voz Passiva', text: 'A negociação parece amadora e o cliente tenta ditar as regras.' },
  { icon: <AlertCircle className="w-8 h-8 text-dark" />, title: 'Risco Latente', text: 'Você trabalha muito, mas vive com o sentimento de prejuízo enorme.' },
];

export default function PainSection() {
  return (
    <section className="py-24 px-6 relative bg-[#050505] overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Luz ambiente roxa profunda mais presente */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(191,0,255,0.08),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-neon-green font-bold tracking-widest uppercase text-xs mb-3 block">⚠️ O CENÁRIO ATUAL</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter">
            O Cenário que Drena seu <span className="text-neon-green">Lucro</span>
          </h2>
          <p className="text-white/60 text-base md:text-lg font-medium max-w-2xl mx-auto">
            Você se identifica com algum desses pontos?
          </p>
        </motion.div>

        {/* Layout 3 em cima, 2 embaixo - Cards Brancos */}
        <div className="flex flex-wrap justify-center gap-6 mb-20">
          {/* Top 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {painPoints.slice(0, 3).map((point, index) => (
              <PainCard key={index} point={point} index={index} />
            ))}
          </div>
          
          {/* Bottom 2 (centralizados) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full md:w-[66%]">
            {painPoints.slice(3, 5).map((point, index) => (
              <PainCard key={index + 3} point={point} index={index + 3} />
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center w-full"
        >
          <p className="text-lg md:text-2xl font-medium text-white/90 italic leading-relaxed whitespace-nowrap">
            O problema não é o seu talento, é a <span className="relative inline-block px-1">
              <span className="text-neon-green font-bold">falta de uma barreira profissional</span>
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-neon-purple shadow-[0_0_10px_rgba(191,0,255,0.5)]"></span>
            </span> que te proteja.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PainCard({ point, index }: { point: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative p-8 rounded-[2rem] bg-white border border-neon-purple/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col items-center justify-center text-center h-full min-h-[220px]"
    >
      {/* Flechinhas Roxas (L-shape refinado) */}
      <div className="absolute top-6 right-6 w-5 h-5 border-t-[4px] border-r-[4px] border-[#9d00d1] rounded-tr-sm opacity-100" />
      <div className="absolute bottom-6 left-6 w-5 h-5 border-b-[4px] border-l-[4px] border-[#9d00d1] rounded-bl-sm opacity-100" />
      
      {/* Círculo Verde com Ícone Preto */}
      <div className="mb-6 w-14 h-14 rounded-full bg-neon-green flex items-center justify-center shadow-[0_0_15px_rgba(57,255,20,0.3)] group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
        {point.icon}
      </div>
      
      <h3 className="text-xl font-black text-[#9d00d1] mb-3 uppercase tracking-tighter leading-none">
        {point.title}
      </h3>
      <p className="text-dark/80 font-medium leading-tight text-sm px-2">
        {point.text}
      </p>
    </motion.div>
  );
}
