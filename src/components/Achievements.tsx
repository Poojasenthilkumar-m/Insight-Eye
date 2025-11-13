import React from 'react';
import { Trophy, BookOpen, Award } from 'lucide-react';
import SectionTitle from './SectionTitle';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="Achievements" subtitle="Recognition & Accomplishments" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
          {/* Hackathon Achievement */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-400 mr-4">
                  <Trophy size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                  Hackathon Finalist
                </h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">PEC Hacks 2.0</h4>
                  <p className="text-gray-600 dark:text-gray-400">Pan India Hackathon, 2024</p>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300">
                  Selected as a finalist among hundreds of competing teams from across India. Developed an innovative solution leveraging AI and machine learning to address real-world problems.
                </p>
                
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                    Team Collaboration
                  </span>
                  <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium ml-2">
                    Rapid Prototyping
                  </span>
                  <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium ml-2 mt-2">
                    Problem Solving
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-600 dark:bg-blue-800 px-8 py-4 transform group-hover:translate-y-0 translate-y-1 transition-transform duration-300">
              <p className="text-white font-medium">Recognized for technical innovation and practical implementation</p>
            </div>
          </div>
          
          {/* Research Publication */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg text-purple-600 dark:text-purple-400 mr-4">
                  <BookOpen size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                  Research Publication
                </h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">International Journal Publication</h4>
                  <p className="text-gray-600 dark:text-gray-400">Insight Eye Project</p>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300">
                  Published research on the Insight Eye project, a deep learning-based lie detection system using eye movement analysis and real-time computer vision techniques.
                </p>
                
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                    Deep Learning
                  </span>
                  <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium ml-2">
                    Computer Vision
                  </span>
                  <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium ml-2 mt-2">
                    Research Methodology
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-600 dark:bg-purple-800 px-8 py-4 transform group-hover:translate-y-0 translate-y-1 transition-transform duration-300">
              <p className="text-white font-medium">Contribution to the field of AI-based behavioral analysis</p>
            </div>
          </div>
        </div>
        
        {/* Additional Achievements */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-center mb-8 text-gray-800 dark:text-gray-200">Additional Accomplishments</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <Award size={20} className="text-blue-600 dark:text-blue-400 mr-3" />
                <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200">Technical Skill Development</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-400">Continuous upskilling in emerging technologies through specialized certifications and hands-on projects.</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <Award size={20} className="text-teal-600 dark:text-teal-400 mr-3" />
                <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200">Academic Excellence</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-400">Maintained a strong academic record while pursuing a challenging technical degree in AI and ML.</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <Award size={20} className="text-purple-600 dark:text-purple-400 mr-3" />
                <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200">Project Implementation</h4>
              </div>
              <p className="text-gray-600 dark:text-gray-400">Successfully developed and implemented multiple projects with real-world applications in various domains.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;