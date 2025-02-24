import React from 'react';
import FeatureCard from './FeatureCard';
import {
  FaMoon,
  FaPlay,
  FaBook,
  FaRocket,
  FaSatellite,
  FaSatelliteDish,
} from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      title: '🌌 Descubra Novos Exoplanetas',
      description:
        'Explore sistemas estelares reais e aprenda sobre exoplanetas usando dados científicos.',
    },
    {
      title: '🕹️ Gameplay Interativo e Gamificado',
      description:
        'Aprenda resolvendo desafios e completando missões enquanto se torna um verdadeiro explorador do espaço!',
    },
    {
      title: '📚 Ciência Acessível para Todos',
      description:
        'Conteúdo baseado em descobertas reais, adaptado para estudantes, professores e curiosos.',
    },
    {
      title: '🚀 Experiência Educativa Imersiva',
      description:
        'Storytelling envolvente e pixel art nostálgico para tornar o aprendizado divertido.',
    },
    {
      title: '🛰️ Tecnologia Baseada em Dados Reais',
      description:
        'Simulações 3D, aprendizado interativo e visualizações inspiradas por missões da NASA.',
    },
    {
      title: '🎯 Missões e Desafios Científicos',
      description:
        'Teste seus conhecimentos completando desafios astronômicos e desbloqueando descobertas incríveis.',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-200 rounded-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            🌠 O Universo na Ponta dos Seus Dedos
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300 font-light">
            Explore, aprenda e descubra os segredos do cosmos com um jogo
            interativo e educativo. Sua jornada pelo universo começa agora!
          </p>
        </div>
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard icon={undefined} key={index} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
