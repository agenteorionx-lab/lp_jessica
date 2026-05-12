import { motion } from 'framer-motion';
import { Scale, Rocket, StopCircle, CreditCard, ChevronRight } from 'lucide-react';

const benefits = [
  { 
    icon: <Scale className="w-6 h-6 text-dark" />, 
    title: 'Segurança Jurídica', 
    desc: 'Cláusulas pensadas especificamente para o mercado de design.',
    color: 'neon-green'
  },
  { 
    icon: <Rocket className="w-6 h-6 text-dark" />, 
    title: 'Posicionamento Premium', 
    desc: 'O cliente te vê como uma empresa, não como um "freelancer".',
    color: 'neon-purple'
  },
  { 
    icon: <StopCircle className="w-6 h-6 text-dark" />, 
    title: 'Fim do Retrabalho', 
    desc: 'Regras claras sobre número de alterações e prazos de resposta.',
    color: 'neon-green'
  },
  { 
    icon: <CreditCard className="w-6 h-6 text-dark" />, 
    title: 'Garantia de Recebimento', 
    desc: 'Estrutura de pagamentos que protege o seu tempo.',
    color: 'neon-purple'
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 px-6 relative bg-[#050505] overflow-hidden min-h-[90vh] flex flex-col justify-center">
      {/* Luz ambiente sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(191,0,255,0.05),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter leading-tight">
            POR QUE ESTE CONTRATO É <br />
            <span className="text-neon-purple">DIFERENTE?</span>
          </h2>
          <div className="h-1 w-16 bg-neon-purple mx-auto rounded-full"></div>
        </motion.div>

        {/* Layout Escadinha - Cards Brancos */}
        <div className="flex flex-col space-y-4 md:space-y-5">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-full md:w-[90%]"
              style={{
                marginLeft: typeof window !== 'undefined' && window.innerWidth > 768 ? `${index * 5}%` : '0',
              }}
            >
              <div className={`
                relative overflow-hidden
                bg-white
                border-l-[6px] ${benefit.color === 'neon-green' ? 'border-neon-green' : 'border-neon-purple'}
                p-5 md:p-6 rounded-2xl transition-all duration-500
                hover:translate-x-2
                shadow-[0_10px_30px_rgba(0,0,0,0.5)]
              `}>
                <div className="flex items-center space-x-5 md:space-x-6">
                  <div className={`
                    flex-shrink-0 w-12 h-12 
                    rounded-xl flex items-center justify-center
                    ${benefit.color === 'neon-green' ? 'bg-neon-green text-dark' : 'bg-neon-purple text-dark'}
                    shadow-[0_0_15px_rgba(57,255,20,0.2)]
                  `}>
                    {benefit.icon}
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg md:text-xl font-black text-dark uppercase tracking-tight">
                        {benefit.title}
                      </h3>
                      <ChevronRight className={`hidden md:block w-5 h-5 ${benefit.color === 'neon-green' ? 'text-neon-green' : 'text-neon-purple'}`} />
                    </div>
                    <p className="text-dark/90 text-sm md:text-base font-bold mt-1 leading-tight">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
