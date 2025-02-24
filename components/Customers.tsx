'use client';
import React from 'react';

const partners = [
  { src: '/assets/partner1.png', alt: 'Parceiro 1' },
  { src: '/assets/partner2.png', alt: 'Parceiro 2' },
];

const Customers: React.FC = () => {
  return (
    <div className="w-full py-12 bg-black dark:bg-white">
      <div className="w-full px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white dark:text-black">
            Parceiros que apoiam nossa jornada 🚀
          </h2>
        </div>

        <div className="relative overflow-hidden w-full">
          <div className="flex space-x-12 animate-scroll">
            {partners.concat(partners).map(({ src, alt }, index) => (
              <img
                key={index}
                src={src}
                alt={alt}
                className="w-32 md:w-40 lg:w-52 h-auto flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scroll 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Customers;
