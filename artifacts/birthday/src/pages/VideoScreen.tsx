import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onMore: () => void;
}

export default function VideoScreen({ onMore }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showButton, setShowButton] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleVideoClick = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
      setVideoStarted(true);
    }
  };

  return (
    <div className="video-screen" onClick={handleVideoClick}>
      <video
        ref={videoRef}
        className="fullscreen-video"
        src="/birthday_video.mp4"
        autoPlay
        muted={false}
        playsInline
        loop
        onPlay={() => setVideoStarted(true)}
      />

      {!videoStarted && (
        <motion.div
          className="play-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="play-btn-circle"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg viewBox="0 0 60 60" fill="white" width="60" height="60">
              <polygon points="20,10 50,30 20,50" />
            </svg>
          </motion.div>
          <p className="play-hint">Tap to play</p>
        </motion.div>
      )}

      <AnimatePresence>
        {showButton && (
          <motion.div
            className="more-btn-container"
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <motion.button
              className="more-btn"
              onClick={(e) => {
                e.stopPropagation();
                onMore();
              }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(255,182,200,0.4)",
                  "0 0 40px rgba(255,182,200,0.8)",
                  "0 0 20px rgba(255,182,200,0.4)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>More Surprises</span>
              <span className="btn-arrow">→</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
