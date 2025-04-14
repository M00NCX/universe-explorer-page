'use client';
import { useState } from 'react';

const faqs = [
  {
    title: 'Inovação no Ensino de Ciências',
    content:
      'O Explorador do Universo utiliza tecnologias inovadoras para tornar o aprendizado de ciências mais acessível e envolvente. Através de visualizações interativas e simulações baseadas em dados reais, transformamos conceitos complexos em experiências intuitivas.',
  },
  {
    title: 'Gamificação para Engajamento',
    content:
      'Utilizamos elementos de jogos como missões, conquistas e competições para aumentar o engajamento dos estudantes. Nossa abordagem gamificada torna o aprendizado mais divertido e motivador, incentivando a exploração contínua do conteúdo.',
  },
  {
    title: 'Solução Educacional para Escolas e Editoras',
    content:
      'Oferecemos uma plataforma completa que pode ser integrada ao currículo escolar, com relatórios de desempenho, material de apoio para professores e conteúdo alinhado com a BNCC. Para editoras, disponibilizamos oportunidades de parceria para desenvolvimento de conteúdo digital complementar.',
  },
  {
    title: 'Para Quem é o Explorador do Universo?',
    content:
      'Nosso jogo é ideal para estudantes do ensino fundamental e médio, educadores que buscam recursos inovadores para suas aulas, e entusiastas da astronomia de todas as idades. Desenvolvemos o conteúdo para ser acessível e envolvente para diferentes níveis de conhecimento.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-black to-purple-950/50"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
            FAQ
          </h2>
          <p className="max-w-[700px] text-gray-300 md:text-xl/relaxed">
            Perguntas frequentes sobre o Explorador do Universo
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-purple-900/20 border border-purple-600/30 p-6 rounded-lg"
            >
              <button
                onClick={() => toggle(index)}
                className="flex justify-between w-full text-left text-xl font-bold text-white mb-2"
              >
                {faq.title}
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <p className="text-gray-300 mt-2 transition-all duration-300 ease-in-out">
                  {faq.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
