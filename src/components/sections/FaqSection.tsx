import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  { q: 'Preciso de CNPJ?', a: 'Não, o contrato serve para profissionais autônomos (CPF) e empresas (CNPJ).' },
  { q: 'É difícil de editar?', a: 'Não, você recebe em formatos simples (Word e Google Docs) e um guia passo a passo de como preencher.' },
  { q: 'O acesso é vitalício?', a: 'Sim, você compra uma vez e usa em todos os seus projetos futuros, pagando apenas uma vez.' },
  { q: 'Preciso de um advogado para usar esse contrato?', a: 'Não. A base dele já foi estruturada e revisada com apoio jurídico e validada no mercado. Ele está pronto para proteger o seu negócio.' },
  { q: 'Serve para outros serviços além de Identidade Visual?', a: 'O documento foi criado com foco em Identidade Visual, mas você receberá o "Bônus 3: Cláusulas Extras", que te ajuda a adaptar facilmente para Web Design, Social Media ou outros serviços criativos.' },
  { q: 'E se o cliente quiser alterar alguma cláusula?', a: 'O contrato é 100% editável. Você tem total liberdade para negociar e ajustar partes específicas antes da assinatura, mantendo a proteção essencial do projeto.' },
  { q: 'Como e quando recebo o acesso ao material?', a: 'O acesso é imediato. Assim que o pagamento for aprovado, você receberá um e-mail automático com as instruções e o link para fazer o download de todos os arquivos.' },
  { q: 'Esse contrato tem validade jurídica se for assinado digitalmente?', a: 'Sim! Hoje em dia, assinaturas digitais através de plataformas validadas possuem total validade legal, agilizando muito o processo de fechamento de projetos.' },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-24 bg-dark relative z-10">
      <div className="max-w-4xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <HelpCircle className="w-12 h-12 text-neon-purple text-neon-glow-purple mb-4" />
          <h2 className="text-3xl md:text-5xl font-black text-light mb-4 uppercase tracking-tighter">
            FAQ <span className="text-neon-green text-neon-glow-green">(Dúvidas Comuns)</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-neon-purple/50 transition-colors"
            >
              <button 
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
              >
                <span className="font-bold text-lg text-light group-hover:text-neon-green transition-colors">{faq.q}</span>
                <ChevronDown className={`w-6 h-6 text-neon-green transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-light/50 border-t border-white/5 font-medium leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
