import { motion } from 'framer-motion';

export default function AuthorSection() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 relative z-10 bg-dark">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-12">
        
        {/* Placeholder para a Imagem */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 aspect-square rounded-3xl overflow-hidden border-2 border-neon-purple/50 relative shadow-[0_0_30px_rgba(65,29,95,0.3)]"
        >
          <img 
            src="/jessica.jpg" 
            alt="Jéssica - Foca no Sonho" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent pointer-events-none" />
        </motion.div>

        {/* Texto da Autora */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 space-y-6 text-light/90 text-lg leading-relaxed"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-light mb-6">QUEM É <span className="text-neon-purple">JÉSSICA?</span></h2>
          
          <p>
            Jéssica atua como CEO da Foca no Sonho Design há mais de 5 anos, lidando diariamente com a construção de marcas de alto padrão, decisões de posicionamento e os desafios reais da gestão de empresas no mercado digital.
          </p>
          
          <p>
            Sua experiência não vem apenas da teoria, mas da prática de quem lidera uma operação sólida, acompanhando centenas de casos, analisando cenários complexos no Instagram e orientando negócios sobre como transformar o design em um ativo estratégico de vendas. É exatamente essa vivência de mercado que é levada para dentro de cada projeto.
          </p>
          
          <p>
            Atualmente, ocupa uma posição de referência no cenário do design estratégico, unindo o domínio de processos de gestão empresarial à criação de ecossistemas visuais de alta performance. Sua atuação é focada em marcas que buscam maturidade, clareza comercial e um posicionamento que transmita autoridade imediata.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
