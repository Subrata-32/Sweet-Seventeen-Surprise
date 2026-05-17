import { motion } from "framer-motion";

interface Props { photos: string[]; labels: string[]; }

const BALLOON_COLORS = [
  "#F9A8D4","#FCD34D","#86EFAC","#A5B4FC",
  "#FCA5A5","#6EE7B7","#FDE68A","#BAE6FD",
  "#DDD6FE","#FBCFE8","#A7F3D0","#FEF08A",
];

interface BallData {
  id: number; x: number; color: string;
  delay: number; dur: number; size: number;
  photo?: string; sway: number;
}

function makeBalloons(photos: string[]): BallData[] {
  const count = 22;
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 2 + (i / count) * 96 + (i % 2 === 0 ? 1.5 : -1.5),
    color: BALLOON_COLORS[i % BALLOON_COLORS.length],
    delay: (i / count) * 7,
    dur: 8 + (i % 6) * 1.4,
    size: i < photos.length ? 90 : 60 + (i % 4) * 14,
    photo: photos[i],
    sway: 20 + (i % 6) * 10,
  }));
}

const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: 2 + (i * 3.5) % 96,
  y: 5 + (i * 7) % 85,
  size: 10 + (i % 4) * 8,
  dur: 1.8 + (i % 5) * 0.5,
  delay: (i * 0.3) % 3,
  emoji: ["✨","⭐","🌟","💫","✦","🌸","💖","🎀"][i % 8],
}));

const STREAMERS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: 3 + (i / 12) * 94,
  color: BALLOON_COLORS[i % BALLOON_COLORS.length],
  delay: (i * 0.6) % 4,
  dur: 5 + (i % 4) * 1.5,
}));

function Balloon({ b }: { b: BallData }) {
  const h = b.size * 1.15;
  const vH = typeof window !== "undefined" ? window.innerHeight : 900;
  return (
    <motion.div
      style={{ position: "absolute", left: `${b.x}%`, bottom: -(h + 90), display: "flex", flexDirection: "column", alignItems: "center" }}
      animate={{ y: [0, -(vH + 350)], x: [0, b.sway, -b.sway, b.sway * 0.5, 0] }}
      transition={{
        y: { duration: b.dur, delay: b.delay, repeat: Infinity, ease: "linear" },
        x: { duration: b.dur * 0.55, delay: b.delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div style={{
        width: b.size, height: h, overflow: "hidden", position: "relative",
        borderRadius: "50% 50% 50% 50% / 45% 45% 55% 55%",
        background: b.photo ? `url(${b.photo}) center/cover` : b.color,
        boxShadow: `inset -6px -6px 14px rgba(0,0,0,0.1), inset 5px 5px 12px rgba(255,255,255,0.35)`,
        flexShrink: 0,
      }}>
        {!b.photo && (
          <div style={{
            position: "absolute", top: "14%", left: "16%",
            width: "28%", height: "28%",
            background: "rgba(255,255,255,0.45)", borderRadius: "50%",
          }} />
        )}
      </div>
      <div style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: b.color, margin: "1px auto 0", flexShrink: 0 }} />
      <div style={{ width: 1.5, height: 70, background: "rgba(160,114,140,0.3)", margin: "0 auto", flexShrink: 0 }} />
    </motion.div>
  );
}

export default function Moments({ photos, labels }: Props) {
  const balloons = makeBalloons(photos);

  return (
    <div style={{
      position: "fixed", inset: 0, overflow: "hidden",
      background: "linear-gradient(160deg, #FFF0F8 0%, #FFF8F0 35%, #F0F8FF 65%, #F8F0FF 100%)",
    }}>
      {/* Floating emoji stars */}
      {STARS.map(s => (
        <motion.div key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`, top: `${s.y}%`,
            fontSize: s.size, pointerEvents: "none", userSelect: "none",
          }}
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.8, 1.2, 0.8], rotate: [-10, 10, -10] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        >{s.emoji}</motion.div>
      ))}

      {/* Streamers falling */}
      {STREAMERS.map(s => (
        <motion.div key={s.id}
          style={{
            position: "absolute", left: `${s.x}%`, top: -30,
            width: 6, height: 40, backgroundColor: s.color,
            borderRadius: 4, opacity: 0.6,
          }}
          animate={{ y: [0, typeof window !== "undefined" ? window.innerHeight + 60 : 900], rotate: [0, 180, 360], opacity: [0.6, 0.8, 0] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* All balloons */}
      {balloons.map(b => <Balloon key={b.id} b={b} />)}

      {/* Center message */}
      <motion.div
        style={{
          position: "absolute", bottom: "10%", left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center", pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <motion.p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.1rem, 4vw, 1.8rem)",
            fontStyle: "italic", color: "#C0507A",
            textShadow: "0 2px 12px rgba(255,255,255,0.9)",
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(10px)",
            padding: "12px 28px", borderRadius: 50,
            border: "1px solid rgba(244,114,182,0.2)",
          }}
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          Every memory with you is a treasure 💖
        </motion.p>
      </motion.div>
    </div>
  );
}
