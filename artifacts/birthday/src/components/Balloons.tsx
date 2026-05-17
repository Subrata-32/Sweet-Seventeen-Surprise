import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Props {
  photos: string[];
}

const BALLOON_COLORS = [
  "#FF85A2", "#FFD700", "#B5E8FF", "#C8A2C8",
  "#90EE90", "#FFB347", "#FF6B9D", "#87CEEB",
];

interface BalloonData {
  id: number;
  x: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  photo?: string;
  swayAmt: number;
}

function generateBalloons(photos: string[]): BalloonData[] {
  const balloons: BalloonData[] = [];

  for (let i = 0; i < 18; i++) {
    balloons.push({
      id: i,
      x: 3 + (i / 18) * 94 + (Math.random() - 0.5) * 6,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      delay: Math.random() * 4,
      duration: 7 + Math.random() * 6,
      size: 60 + Math.random() * 30,
      photo: i < photos.length ? photos[i] : undefined,
      swayAmt: 20 + Math.random() * 30,
    });
  }

  photos.forEach((photo, idx) => {
    if (idx >= 18) return;
    balloons[idx].photo = photo;
    balloons[idx].size = 90 + Math.random() * 20;
  });

  return balloons;
}

function BalloonItem({ b }: { b: BalloonData }) {
  return (
    <motion.div
      className="balloon-item"
      style={{ left: `${b.x}%`, bottom: "-160px" }}
      animate={{
        y: [0, -(window.innerHeight + 300)],
        x: [0, b.swayAmt, -b.swayAmt, b.swayAmt / 2, 0],
      }}
      transition={{
        y: { duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" },
        x: { duration: b.duration / 2, delay: b.delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div
        className="balloon-shape"
        style={{
          width: b.size,
          height: b.size * 1.15,
          background: b.photo
            ? `url(${b.photo}) center/cover`
            : b.color,
          borderRadius: "50% 50% 50% 50% / 45% 45% 55% 55%",
        }}
      >
        {!b.photo && (
          <div className="balloon-shine" />
        )}
        {b.photo && (
          <div className="balloon-photo-overlay" style={{ borderRadius: "50% 50% 50% 50% / 45% 45% 55% 55%" }} />
        )}
      </div>
      <div className="balloon-knot" style={{ backgroundColor: b.color }} />
      <div className="balloon-string" />
    </motion.div>
  );
}

export default function Balloons({ photos }: Props) {
  const balloons = generateBalloons(photos);

  return (
    <div className="balloons-section">
      <motion.h2
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Your Beautiful Moments
      </motion.h2>

      <div className="balloons-stage">
        {balloons.map((b) => (
          <BalloonItem key={b.id} b={b} />
        ))}

        <div className="balloons-ground">
          <motion.div
            className="ground-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>Every memory with you is a treasure</span>
            <span className="ground-emoji">💖</span>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="photo-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            className="photo-frame"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.2, type: "spring", bounce: 0.4 }}
            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
          >
            <img src={photo} alt={`Memory ${i + 1}`} className="photo-img" />
            <div className="photo-caption">
              {i === 0 ? "Present Day" : i === 1 ? "Little Star" : "Always Beautiful"}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
