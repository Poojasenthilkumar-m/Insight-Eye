import React from 'react';
import { GraduationCap, BookOpen, BrainCircuit } from 'lucide-react';
import SectionTitle from './SectionTitle';

const AboutMe: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="About Me" subtitle="My Background & Journey" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-100/50 dark:bg-blue-900/50 rounded-lg mr-4">
                <GraduationCap className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div>
              <p className="text-gray-700 dark:text-gray-300 mb-3">B.Tech in Artificial Intelligence and Machine Learning</p>
              <p className="text-gray-600 dark:text-gray-400">M. Kumarasamy College of Engineering</p>
              <p className="text-gray-600 dark:text-gray-400">CGPA: 7.6</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-teal-100/50 dark:bg-teal-900/50 rounded-lg mr-4">
                <BrainCircuit className="text-teal-600 dark:text-teal-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Interests</h3>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              {['Artificial Intelligence & Machine Learning', 'Computer Vision', 'Cybersecurity', 'Cloud Computing', 'Zero Trust Network Access (ZTNA)'].map((interest, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-teal-500 dark:bg-teal-400"></span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-purple-100/50 dark:bg-purple-900/50 rounded-lg mr-4">
                <BookOpen className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Profile</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              A dedicated tech enthusiast with a passion for implementing AI and ML solutions to solve real-world problems. 
              My academic and practical experience covers deep learning, computer vision, and cybersecurity, with a focus on 
              developing innovative applications that bridge technological gaps.
            </p>
          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 text-center text-gray-800 dark:text-gray-200">My Journey</h3>
          
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-teal-500 rounded-full"></div>
            
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 inline-block">
                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">Started B.Tech in AI & ML</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Began my academic journey focusing on artificial intelligence and machine learning.</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1"></div>
              </div>
              
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                    <h4 className="text-lg font-semibold text-purple-600 dark:text-purple-400">Research & Publication</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Developed the Insight Eye project and published findings in an international journal.</p>
                  </div>
                </div>
              </div>
              
              <div className="relative flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 inline-block">
                    <h4 className="text-lg font-semibold text-teal-600 dark:text-teal-400">Hackathon Finalist</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Became a finalist at PEC Hacks 2.0, a Pan India Hackathon in 2024.</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-teal-500 border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1"></div>
              </div>
              
              <div className="relative flex items-center">
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-gray-900"></div>
                <div className="flex-1 pl-8">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">Advanced Certifications</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Obtained specialized certifications in cybersecurity, data analytics, cloud computing, and generative AI.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;