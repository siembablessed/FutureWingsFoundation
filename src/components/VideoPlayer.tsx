import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
}

const VideoPlayer = ({ src, poster, alt, className = '' }: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  return (
    <div 
      className={`relative group ${className}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full h-48 sm:h-56 lg:h-64 object-cover rounded-lg"
        muted={isMuted}
        onEnded={handleVideoEnd}
        onClick={togglePlay}
      />
      
      {/* Play/Pause Button */}
      <button 
        onClick={togglePlay}
        className="absolute inset-0 flex items-center justify-center bg-foreground/20 rounded-lg hover:bg-foreground/30 transition-colors group-hover:bg-foreground/10"
        aria-label={isPlaying ? 'Pause video' : 'Play video'}
      >
        <div className="w-12 sm:w-14 h-12 sm:h-14 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
          {isPlaying ? (
            <Pause className="w-6 sm:w-7 h-6 sm:h-7 text-foreground" />
          ) : (
            <Play className="w-6 sm:w-7 h-6 sm:h-7 text-foreground ml-1" />
          )}
        </div>
      </button>

      {/* Volume Control */}
      {showControls && (
        <button
          onClick={toggleMute}
          className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-foreground" />
          ) : (
            <Volume2 className="w-4 h-4 text-foreground" />
          )}
        </button>
      )}

      {/* Video Title/Alt text overlay */}
      <div className="absolute bottom-3 left-3 right-3 bg-background/80 backdrop-blur-sm rounded px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-sm text-foreground font-medium truncate">{alt}</p>
      </div>
    </div>
  );
};

export default VideoPlayer;