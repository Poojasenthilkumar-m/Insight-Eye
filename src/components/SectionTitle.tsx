import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-gray-200">
        {title}
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
      <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto mt-4"></div>
    </div>
  );
};

export default SectionTitle;