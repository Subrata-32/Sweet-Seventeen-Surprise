import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onMore: () => void; }

export default function VideoScreen({ onMore }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showBtn, setShowBtn] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowBtn(true), 3500);
    return () => clearTimeout(t);
  }, []);

  const handleClick = () => {
    videoRef.current?.play().catch(() => {});
    setStarted(true);
  };

  return (
    <div className="video-screen" onClick={handleClick}>
      <video ref={videoRef} className="fullscreen-video"
        src="/birthday_video.mp4" autoPlay muted={false} playsInline loop
        onPlay={() => setStarted(true)}
      />

      {!started && (
        <motion.div className="play-overlay" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}>
          <motion.div className="play-btn-circle"
            animate={{ scale:[1,1.1,1] }} transition={{ duration:1.4, repeat:Infinity }}
          >
            <svg viewBox="0 0 60 60" fill="white" width="54" height="54">
              <polygon points="20,10 50,30 20,50" />
            </svg>
          </motion.div>
          <p className="play-hint">Tap to play</p>
        </motion.div>
      )}

      <AnimatePresence>
        {showBtn && (
          <motion.div className="more-btn-container"
            initial={{ opacity:0, y:28, scale:0.85 }} animate={{ opacity:1, y:0, scale:1 }}
            exit={{ opacity:0 }} transition={{ type:"spring", bounce:0.45 }}
          >
            <motion.button className="more-btn"
              onClick={e => { e.stopPropagation(); onMore(); }}
              animate={{ boxShadow:["0 8px 32px rgba(236,72,153,0.4)","0 8px 48px rgba(236,72,153,0.7)","0 8px 32px rgba(236,72,153,0.4)"] }}
              transition={{ duration:1.6, repeat:Infinity }}
              whileHover={{ scale:1.06 }} whileTap={{ scale:0.96 }}
            >
              <span>See Your Surprise</span><span>→</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
