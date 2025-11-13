import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import SectionTitle from './SectionTitle';

type Certification = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: 'cybersecurity' | 'data' | 'cloud' | 'ai';
  description: string;
};

const Certifications: React.FC = () => {
  const [expandedCert, setExpandedCert] = useState<number | null>(null);
  
  const certifications: Certification[] = [
    {
      id: 1,
      title: "Fortinet Cybersecurity Associate",
      issuer: "Fortinet",
      date: "2023",
      category: 'cybersecurity',
      description: "Certification covering core cybersecurity concepts, network security principles, and threat mitigation strategies."
    },
    {
      id: 2,
      title: "IBM Data Analytics with Python",
      issuer: "IBM",
      date: "2023",
      category: 'data',
      description: "Comprehensive certification on data analytics techniques, statistical analysis, and data visualization using Python."
    },
    {
      id: 3,
      title: "NPTEL Cloud Computing",
      issuer: "NPTEL",
      date: "2022",
      category: 'cloud',
      description: "In-depth course on cloud architecture, deployment models, and services."
    },
    {
      id: 4,
      title: "NPTEL Internet of Things",
      issuer: "NPTEL",
      date: "2022",
      category: 'cloud',
      description: "Comprehensive coverage of IoT technologies, protocols, and applications."
    },
    {
      id: 5,
      title: "NPTEL Edge Machine Learning",
      issuer: "NPTEL",
      date: "2023",
      category: 'ai',
      description: "Advanced concepts in implementing machine learning models at the edge for real-time processing."
    },
    {
      id: 6,
      title: "Oracle Generative AI",
      issuer: "Oracle",
      date: "2023",
      category: 'ai',
      description: "Certification covering generative AI technologies, large language models, and their practical applications."
    }
  ];
  
  const toggleCertification = (id: number) => {
    setExpandedCert(expandedCert === id ? null : id);
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <SectionTitle title="Certifications" subtitle="Professional Qualifications" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {certifications.map(cert => (
            <div 
              key={cert.id}
              className={`bg-white dark:bg-gray-900 rounded-xl p-6 shadow transition-all duration-300 hover:shadow-md ${
                expandedCert === cert.id ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''
              }`}
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-lg mr-4 flex-shrink-0 ${
                  cert.category === 'cybersecurity' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                  cert.category === 'data' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                  cert.category === 'cloud' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
                  'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                }`}>
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">{cert.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                    {cert.issuer} • {cert.date}
                  </p>
                  
                  {expandedCert === cert.id && (
                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-3">{cert.description}</p>
                  )}
                  
                  <button
                    onClick={() => toggleCertification(cert.id)}
                    className="inline-flex items-center mt-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                  >
                    {expandedCert === cert.id ? 'Show Less' : 'Show Details'}
                    <ExternalLink size={14} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-700 dark:text-gray-300">
            Additional certifications and courses in emerging technologies are regularly pursued to stay updated with industry trends.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;