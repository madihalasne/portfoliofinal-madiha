import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackClassName = 'bg-gradient-to-br from-[#194E34]/20 to-[#0B1F3A]/30 text-[#194E34]',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Illustration'}
        className={`flex flex-col items-center justify-center p-4 text-center ${fallbackClassName} ${className}`}
      >
        <svg viewBox="0 0 32 32" className="w-8 h-8 mb-1.5 opacity-60" aria-hidden="true">
          <path
            d="M16 4c4 4 6 9 3 14-3 4-9 2-9-3 0-5 3-8 6-11z"
            fill="currentColor"
          />
          <circle cx="16" cy="24" r="2.5" fill="currentColor" opacity="0.6" />
        </svg>
        {(fallbackTitle || alt) && (
          <span className="font-body text-xs font-medium opacity-80 line-clamp-2">
            {fallbackTitle || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
