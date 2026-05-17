import { motion } from "framer-motion";

interface Props {
  photos: string[];
  labels: string[];
}

const BALLOON_COLORS = [
  "#FF85A2", "#FFD700", "#B5E8FF", "#C8A2C8",
  "#90EE90", "#FFB347", "#FF6B9D", "#87CEEB",
  "#DDA0DD", "#F0E68C",
];

interface BalloonData {
  id: number;
  x: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  photo?: string;
  sway: number;
}

function makeBalloons(photos: string[]): BalloonData[] {
  const count = 14;
  const balloons: BalloonData[] = [];

  for (let i = 0; i < count; i++) {
    balloons.push({
      id: i,
      x: 4 + (i / count) * 92 + (i % 3 === 0 ? 2 : -2),
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      delay: (i / count) * 5,
      duration: 8 + (i % 4) * 1.5,
      size: i < photos.length ? 88 : 55 + (i % 3) * 10,
      photo: photos[i] ?? undefined,
      sway: 18 + (i % 5) * 8,
    });
  }

  return balloons;
}

function BalloonItem({ b }: { b: BalloonData }) {
  const h = b.size * 1.15;
  return (
    <motion.div
      className="balloon-item"
      style={{ left: `${b.x}%`, bottom: -h - 80 }}
      animate={{
        y: [0, -(typeof window !== "undefined" ? window.innerHeight : 800) - 300],
        x: [0, b.sway, -b.sway, b.sway * 0.5, 0],
      }}
      transition={{
        y: { duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear" },
        x: { duration: b.duration * 0.55, delay: b.delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div
        style={{
          width: b.size,
          height: h,
          background: b.photo ? `url(${b.photo}) center/cover` : b.color,
          borderRadius: "50% 50% 50% 50% / 45% 45% 55% 55%",
          boxShadow: `inset -5px -5px 10px rgba(0,0,0,0.1), inset 3px 3px 8px rgba(255,255,255,0.3)`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {!b.photo && (
          <div style={{
            position: "absolute", top: "14%", left: "18%",
            width: "26%", height: "26%",
            background: "rgba(255,255,255,0.45)", borderRadius: "50%",
          }} />
        )}
      </div>
      <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: b.color, margin: "1px auto 0" }} />
      <div style={{ width: 1, height: 55, background: "rgba(150,100,120,0.45)", margin: "0 auto" }} />
    </motion.div>
  );
}

export default function Balloons({ photos, labels }: Props) {
  const balloons = makeBalloons(photos);

  return (
    <div className="balloons-section">
      <motion.h2 className="section-heading" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        Your Beautiful Moments
      </motion.h2>

      <div className="balloons-stage">
        {balloons.map((b) => <BalloonItem key={b.id} b={b} />)}
        <div className="balloons-ground">
          <motion.div className="ground-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <span>Every memory with you is a treasure</span>
            <span> 💖</span>
          </motion.div>
        </div>
      </div>

      <motion.div className="photo-grid" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            className="photo-frame"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.07, type: "spring", bounce: 0.35 }}
            whileHover={{ scale: 1.06, rotate: i % 2 === 0 ? 2 : -2, zIndex: 10 }}
          >
            <img src={photo} alt={labels[i]} className="photo-img" />
            <div className="photo-caption">{labels[i]}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
