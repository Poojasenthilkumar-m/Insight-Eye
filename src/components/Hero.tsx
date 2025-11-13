import React, { useEffect, useRef } from 'react';
import { Github as GitHub, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let interval: NodeJS.Timeout | null = null;
    
    const startAnimation = () => {
      let iteration = 0;
      const originalText = "Vaishali Sakthivel";
      
      if (titleRef.current) {
        clearInterval(interval as NodeJS.Timeout);
        
        interval = setInterval(() => {
          if (titleRef.current) {
            titleRef.current.innerText = originalText
              .split("")
              .map((letter, index) => {
                if (index < iteration) {
                  return originalText[index];
                }
                
                if (letter === " ") return " ";
                return letters[Math.floor(Math.random() * 26)];
              })
              .join("");
            
            if (iteration >= originalText.length) {
              clearInterval(interval as NodeJS.Timeout);
            }
            
            iteration += 1 / 3;
          }
        }, 30);
      }
    };
    
    startAnimation();
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 opacity-50"></div>
      
      {/* Animated background patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-10 w-36 h-36 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-10 left-20 w-44 h-44 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h2 className="text-sm md:text-base uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-4 opacity-0 animate-fade-in-up">AI & Machine Learning Engineer</h2>
            <h1 
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-400 dark:to-teal-300 bg-clip-text text-transparent"
            >
              Vaishali Sakthivel
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl opacity-0 animate-fade-in-up animation-delay-300">
              A tech enthusiast leveraging AI, ML, and cybersecurity to create innovative solutions for real-world challenges.
            </p>
            
            <div className="flex space-x-4 justify-center md:justify-start opacity-0 animate-fade-in-up animation-delay-600">
              <a 
                href="https://github.com/VaishaliSakthivel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <GitHub size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/vaishali-sakthivel-a9b739313/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:vaishalisakthivel.31@gmail.com" 
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative">
              {/* Profile image placeholder - replace this with Vaishali's actual image if available */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 p-1.5 shadow-lg transform hover:rotate-3 transition-all duration-500 opacity-0 animate-fade-in animation-delay-900">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Vaishali Sakthivel" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-lg opacity-70 -z-10"></div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-teal-100 dark:bg-teal-900/30 rounded-full blur-lg opacity-70 -z-10"></div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-0 animate-fade-in animation-delay-1500">
          <span className="text-sm text-gray-500 dark:text-gray-400 mb-2">Scroll Down</span>
          <div className="w-5 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center">
            <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-scroll-down"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;