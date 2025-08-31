import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import type { DeveloperCardProps } from '../types/types';


const DeveloperCard: React.FC<DeveloperCardProps> = ({ name, role, image, github, linkedin, email }) => {
  return (
    <div className="group bg-black rounded-2xl border border-gray-800 overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-2">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-6 space-y-3">
        <h3 className="text-2xl font-bold text-white">{name}</h3>
        <p className="text-cyan-400 font-medium">{role}</p>
        <div className="flex items-center gap-4 mt-4">
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={`mailto:${email}`} className="text-gray-400 hover:text-white transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DeveloperCard;
