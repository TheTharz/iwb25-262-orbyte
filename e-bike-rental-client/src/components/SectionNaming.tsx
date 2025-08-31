import React from 'react';

interface SectionNamingProps {
  name: string;
  subtitle?: string;
  centered?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SectionNaming: React.FC<SectionNamingProps> = ({ 
  name, 
  subtitle, 
  centered = true, 
  size = 'lg' 
}) => {
  const sizeClasses = {
    sm: 'text-2xl md:text-3xl',
    md: 'text-3xl md:text-4xl',
    lg: 'text-4xl md:text-5xl',
    xl: 'text-5xl md:text-6xl'
  };

  return (
    <div className={`mb-8 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className={`${sizeClasses[size]} font-black text-white mb-4 leading-tight`}>
        <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
          {name}
        </span>
      </h2>
      {subtitle && (
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      
      <div className={`mt-6 ${centered ? 'flex justify-center' : ''}`}>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full"></div>
      </div>
    </div>
  );
};

export default SectionNaming;