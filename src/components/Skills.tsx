import React, { useState } from 'react';
import { Code, Wrench, Server } from 'lucide-react';
import SectionTitle from './SectionTitle';

type Skill = {
  name: string;
  category: 'programming' | 'tools' | 'platforms';
};

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'programming' | 'tools' | 'platforms'>('all');
  
  const skills: Skill[] = [
    { name: 'Python', category: 'programming' },
    { name: 'HTML', category: 'programming' },
    { name: 'CSS', category: 'programming' },
    { name: 'Java', category: 'programming' },
    { name: 'Visual Studio', category: 'tools' },
    { name: 'Jupyter Notebook', category: 'tools' },
    { name: 'IBM Watson', category: 'tools' },
    { name: 'VMware', category: 'platforms' },
    { name: 'Kali Linux', category: 'platforms' },
  ];
  
  const filteredSkills = activeTab === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeTab);

  const getCategoryIcon = (category: 'programming' | 'tools' | 'platforms') => {
    switch (category) {
      case 'programming':
        return <Code className="text-blue-500 dark:text-blue-400" size={20} />;
      case 'tools':
        return <Wrench className="text-purple-500 dark:text-purple-400" size={20} />;
      case 'platforms':
        return <Server className="text-teal-500 dark:text-teal-400" size={20} />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <SectionTitle title="Skills" subtitle="My Technical Expertise" />
        
        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {['all', 'programming', 'tools', 'platforms'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={`
                px-6 py-3 rounded-full transition-all duration-300
                ${activeTab === tab 
                  ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg transform -translate-y-1'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:shadow-md hover:-translate-y-0.5'
                }
              `}
            >
              <span className="capitalize">{tab === 'all' ? 'All Skills' : tab}</span>
            </button>
          ))}
        </div>
        
        {/* Skills display */}
        <div className="mt-16">
          {['programming', 'tools', 'platforms'].map((category) => {
            const categorySkills = filteredSkills.filter(skill => skill.category === category);
            if (activeTab !== 'all' && category !== activeTab) return null;
            if (categorySkills.length === 0) return null;
            
            return (
              <div key={category} className="mb-12 last:mb-0">
                <div className="flex items-center mb-6">
                  <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 mr-3">
                    {getCategoryIcon(category as 'programming' | 'tools' | 'platforms')}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 capitalize">
                    {category}
                  </h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`
                        p-4 rounded-xl bg-white dark:bg-gray-900
                        transform hover:-translate-y-1 transition-all duration-300
                        hover:shadow-lg hover:ring-2
                        ${category === 'programming' ? 'hover:ring-blue-500/50' :
                          category === 'tools' ? 'hover:ring-purple-500/50' :
                          'hover:ring-teal-500/50'}
                      `}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          category === 'programming' ? 'bg-blue-500' :
                          category === 'tools' ? 'bg-purple-500' :
                          'bg-teal-500'
                        }`} />
                        <span className="text-gray-800 dark:text-gray-200 font-medium">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Additional skills */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-center mb-8 text-gray-800 dark:text-gray-200">
            Additional Areas of Expertise
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Machine Learning', 'Deep Learning', 'Computer Vision', 
              'Cybersecurity', 'Data Analytics', 'Cloud Computing', 
              'IoT', 'Edge ML', 'Generative AI'
            ].map(skill => (
              <div 
                key={skill}
                className="px-6 py-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700
                  rounded-xl text-gray-800 dark:text-gray-200 shadow-sm hover:shadow-md
                  transition-all duration-300 transform hover:-translate-y-1"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;