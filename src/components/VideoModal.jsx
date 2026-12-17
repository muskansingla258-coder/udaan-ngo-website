import React, { useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import './VideoModal.css';

/**
 * Video Modal Component (Person 2)
 * Syllabus Concepts:
 * - useRef hook to access and control DOM video element directly
 * - Event handling (play, pause, mute toggling)
 * - Accessibility & modal UX
 */
export default function VideoModal({ video, isOpen, onClose }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  useEscapeKey(Boolean(isOpen && video), onClose);

  if (!isOpen || !video) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
      <div className="modal-content video-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="video-player-container">
          <video
            ref={videoRef}
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            poster={video.thumbnail}
            autoPlay
            playsInline
            className="html5-video-player"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          <div className="video-controls-overlay">
            <button className="video-ctrl-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button className="video-ctrl-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
        </div>

        <div className="video-modal-details">
          <h3 id="video-modal-title" className="video-modal-title">{video.title}</h3>
          <p className="video-modal-desc">{video.description}</p>
        </div>
      </div>
    </div>
  );
}
