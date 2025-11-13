import React, { useState } from 'react';
import { Code, Eye, Shield, ExternalLink } from 'lucide-react';
import SectionTitle from './SectionTitle';

type Project = {
  id: number;
  title: string;
  description: string;
  category: 'web' | 'ai' | 'security';
  icon: React.ReactNode;
  details: string;
  techStack: string[];
  imageUrl?: string;
};

const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'web' | 'ai' | 'security'>('all');
  
  const projects: Project[] = [
    {
      id: 1,
      title: "Online FairPrice Shop",
      description: "Digital platform promoting Digital India, reducing consumer-supplier gaps.",
      category: 'web',
      icon: <Code size={24} />,
      details: "A web application designed to promote Digital India by creating a seamless online marketplace for fair price shops. The platform bridges the gap between consumers and suppliers, offering transparent pricing and improved accessibility for essential goods.",
      techStack: ['HTML', 'CSS', 'JavaScript', 'Python'],
      imageUrl: "https://images.pexels.com/photos/7821675/pexels-photo-7821675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    },
    {
      id: 2,
      title: "Insight Eye",
      description: "Deep learning lie detection system using eye movement and real-time computer vision.",
      category: 'ai',
      icon: <Eye size={24} />,
      details: "A cutting-edge lie detection system leveraging deep learning to analyze eye movements in real-time. The project utilizes computer vision techniques to detect subtle eye movement patterns indicative of deception. Research findings were published in an international journal.",
      techStack: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning'],
      imageUrl: "https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    },
    {
      id: 3,
      title: "ZTNA Implementation with ML",
      description: "Zero Trust cybersecurity model using ML to detect anomalies and trigger 2FA or access blocks.",
      category: 'security',
      icon: <Shield size={24} />,
      details: "An advanced Zero Trust Network Access (ZTNA) implementation enhanced with machine learning capabilities. The system continuously monitors user behavior to detect anomalies and automatically triggers appropriate security responses such as two-factor authentication or access blocking.",
      techStack: ['Python', 'Machine Learning', 'Cybersecurity', 'Cloud Computing'],
      imageUrl: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    }
  ];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const toggleProjectDetails = (id: number) => {
    setActiveProject(activeProject === id ? null : id);
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionTitle title="Projects" subtitle="My Key Works" />
        
        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center mt-12 mb-8">
          <button 
            onClick={() => setFilter('all')} 
            className={`m-2 px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'all' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            All Projects
          </button>
          <button 
            onClick={() => setFilter('web')} 
            className={`m-2 px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'web' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Web Development
          </button>
          <button 
            onClick={() => setFilter('ai')} 
            className={`m-2 px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'ai' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            AI & Machine Learning
          </button>
          <button 
            onClick={() => setFilter('security')} 
            className={`m-2 px-6 py-2 rounded-full transition-all duration-300 ${
              filter === 'security' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Cybersecurity
          </button>
        </div>
        
        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className={`bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 ${
                activeProject === project.id ? 'transform scale-105 md:row-span-2' : 'transform hover:-translate-y-2'
              }`}
            >
              {/* Project image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.imageUrl || "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                      project.category === 'web' ? 'bg-blue-500' : 
                      project.category === 'ai' ? 'bg-purple-500' : 'bg-green-500'
                    }`}>
                      {project.category === 'web' ? 'Web Development' : 
                       project.category === 'ai' ? 'AI & ML' : 'Cybersecurity'}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Project content */}
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-md ${
                    project.category === 'web' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 
                    project.category === 'ai' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' : 
                    'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                  } mr-3`}>
                    {project.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{project.title}</h3>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {activeProject === project.id ? project.details : project.description}
                </p>
                
                {activeProject === project.id && (
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map(tech => (
                        <span 
                          key={tech} 
                          className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <button 
                  onClick={() => toggleProjectDetails(project.id)}
                  className={`inline-flex items-center text-sm font-medium ${
                    project.category === 'web' ? 'text-blue-600 dark:text-blue-400' : 
                    project.category === 'ai' ? 'text-purple-600 dark:text-purple-400' : 
                    'text-green-600 dark:text-green-400'
                  }`}
                >
                  {activeProject === project.id ? 'Show Less' : 'Read More'}
                  <ExternalLink size={16} className="ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;