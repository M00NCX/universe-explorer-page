'use client';
import React from 'react';
import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Adryelle Linhares',
    role: 'Discente de Engenharia da Computação',
    image: '/assets/adryelle.jpeg',
    instagram: 'https://instagram.com/drythay',
    linkedin: 'https://www.linkedin.com/in/adryelle-thayne/',
  },
  {
    name: 'José Henrique',
    role: 'Discente de Engenharia da Computação',
    image: '/assets/cintra.jpeg',
    instagram: 'https://instagram.com/henrique_cintra_12/',
    linkedin: 'https://www.linkedin.com/in/jos%C3%A9-henrique-3334411a6/',
  },
  {
    name: 'Rafael Hernanni',
    role: 'Discente de Engenharia da Computação',
    image: '/assets/rafael.jpeg',
    instagram: 'https://www.instagram.com/rafael.hrnn_/',
    linkedin: 'https://www.linkedin.com/in/rafael-hernanni/',
  },
];

const logos = ['/assets/partner1.png', '/assets/partner2.png'];

const ContactPage = () => {
  return (
    <div className="container mx-auto px-6 py-12 text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Entre em Contato
      </h1>

      {/* Contatos Gerais */}
      <div className="mb-12">
        <p className="text-lg text-gray-700 dark:text-gray-300">
          Entre em contato conosco pelo email ou Instagram.
        </p>
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="mailto:contatoexploradordouniverso@gmail.com"
            className="text-blue-500 text-2xl hover:text-blue-700 transition"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://instagram.com/exploradordouniverso"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 text-2xl hover:text-pink-700 transition"
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* Equipe */}
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-white mb-6">
        Nossa Equipe
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition hover:border-red-800 hover:shadow-red-800/50 hover:ring-2 hover:ring-red-800 hover:shadow-xl"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-32 h-32 mx-auto rounded-full mb-4 border-4 border-gray-300 dark:border-gray-700  hover:border-red-800 hover:shadow-red-800/50 hover:ring-2 hover:ring-red-800 hover:shadow-xl"
            />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              {member.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
            <div className="flex justify-center gap-4 mt-3">
              <a
                href={member.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-500 text-2xl hover:text-pink-700 transition"
              >
                <FaInstagram />
              </a>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 text-2xl hover:text-blue-700 transition"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactPage;
