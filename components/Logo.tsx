import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Seven Bike House Logo"
      preserveAspectRatio="xMidYMid meet"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M30 0C13 0 0 13 0 30V42H100V0H30Z M0 48L90 48L45 100H0V48Z M50 100H75C88 100 100 88 100 75V55L50 100Z"
      />
    </svg>
  );
};

export default Logo;