import { useState } from 'react';
import { Eye, ZoomIn } from 'lucide-react';

interface ImageCardProps {
  src: string;
  alt: string;
  className?: string;
  title?: string;
  description?: string;
}

const ImageCard = ({ src, alt, className = '', title, description }: ImageCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div 
      className={`relative group overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Loading skeleton */}
      {!imageLoaded && (
        <div className="w-full h-48 sm:h-56 lg:h-64 bg-muted animate-pulse rounded-lg" />
      )}
      
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-48 sm:h-56 lg:h-64 object-cover rounded-lg transition-transform duration-500 group-hover:scale-110 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={handleImageLoad}
      />
      
      {/* Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent rounded-lg transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* View Icon */}
        <div className="absolute top-3 right-3">
          <div className="w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Eye className="w-5 h-5 text-foreground" />
          </div>
        </div>

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          {title && (
            <h3 className="text-background font-semibold text-lg mb-1">{title}</h3>
          )}
          {description && (
            <p className="text-background/90 text-sm leading-relaxed">{description}</p>
          )}
          {!title && !description && (
            <p className="text-background/90 text-sm font-medium">{alt}</p>
          )}
        </div>

        {/* Zoom indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-background/20 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
            <ZoomIn className="w-6 h-6 text-background" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;