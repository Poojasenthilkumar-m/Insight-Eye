import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              VS
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0 md:mr-6">
              &copy; {currentYear} Vaishali Sakthivel. All rights reserved.
            </p>
            
            <div className="flex space-x-4">
              <a href="#home" className="text-gray-400 hover:text-white text-sm transition-colors">Home</a>
              <a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors">About</a>
              <a href="#projects" className="text-gray-400 hover:text-white text-sm transition-colors">Projects</a>
              <a href="#contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col items-center">
          <p className="flex items-center text-gray-400 text-sm">
            Made with <Heart size={14} className="mx-1 text-red-500" /> using React & TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;