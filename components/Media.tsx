import React from 'react';

const mediaMentions = [
  {
    title: 'Campus Mobile: conheça os projetos finalistas da 13ª edição',
    description:
      'Nosso projeto foi finalista da 13ª edição do Campus Mobile na categoria Educação, destacando como usamos a tecnologia para ensinar sobre exoplanetas.',
    link: 'https://www.institutoclaro.org.br/nossas-novidades/campus-mobile-conheca-os-projetos-finalistas-da-13a-edicao/',
    image: '/assets/materia1.png',
  },
  {
    title:
      'Equipe da Univasf é finalista na 13ª edição do Campus Mobile com jogo educativo',
    description:
      'O projeto tem como objetivo ensinar ciências e astronomia para crianças do ensino fundamental ao ensino médio de forma interativa e divertida. Confira a matéria completa!',
    link: 'https://www.carlosbritto.com/equipe-da-univasf-e-finalista-na-13a-edicao-do-campus-mobile-com-jogo-educativo/?y',
    image: '/assets/materia2.png',
  },
];

const Media = () => {
  return (
    <div className="container mx-auto px-6 py-8 text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Onde Estamos 🌎
      </h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-12">
        Confira algumas matérias e reportagens sobre o Explorador do Universo.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {mediaMentions.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md  hover:border-blue-400 hover:shadow-blue-400/50 hover:ring-2 hover:ring-blue-400 hover:shadow-xl transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-50 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {item.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {item.description}
            </p>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-700 mt-4 inline-block"
            >
              Leia a matéria →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Media;
