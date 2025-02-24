import React from 'react';

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-all duration-300 ease-in-out border border-transparent hover:border-blue-400 hover:shadow-blue-400/50 hover:ring-2 hover:ring-blue-400 hover:shadow-xl">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 font-light">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
