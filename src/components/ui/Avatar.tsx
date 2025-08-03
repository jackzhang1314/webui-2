import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  size = 'md',
  fallback = 'M',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const baseClasses = `${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-r from-blue-500 to-purple-500 ${className}`;

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${baseClasses} object-cover`}
      />
    );
  }

  return (
    <div className={baseClasses}>
      {fallback}
    </div>
  );
};

export default Avatar;