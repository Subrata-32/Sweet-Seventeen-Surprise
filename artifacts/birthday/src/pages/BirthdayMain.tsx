import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Balloons from "../components/Balloons";
import Cake from "../components/Cake";
import Notebook from "../components/Notebook";
import { playHappyBirthday } from "../utils/music";

const PHOTOS = [
  "/photo1.jpg", "/photo2.png", "/photo3.jpg",
  "/photo4.jpg", "/photo5.jpg", "/photo6.jpg",
  "/photo7.jpg", "/photo8.jpg", "/photo9.jpg", "/photo10.jpg",
];

const PHOTO_LABELS = [
  "Always beautiful", "Tiny wonder", "Glow queen",
  "Big smiles", "Family love", "Goofball vibes",
  "Elegance", "Laid-back queen", "Little champ", "Night vibes",
];

export default function BirthdayMain() {
  const [section, setSection] = useState<"cake" | "balloons" | "notebook">("cake");
  const [candlesLit, setCandlesLit] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const stopMusicRef = useRef<(() => void) | null>(null);
  const [confettiPop, setConfettiPop] = useState(false);

  useEffect(() => {
    const { stop } = playHappyBirthday();
    stopMusicRef.current = stop;
    setMusicPlaying(true);
    return () => stop();
  }, []);

  const toggleMusic = () => {
    if (musicPlaying && stopMusicRef.current) {
      stopMusicRef.current();
      stopMusicRef.current = null;
      setMusicPlaying(false);
    } else {
      const { stop } = playHappyBirthday();
      stopMusicRef.current = stop;
      setMusicPlaying(true);
    }
  };

  const blowCandles = () => {
    setCandlesLit(false);
    setConfettiPop(true);
    setTimeout(() => setConfettiPop(false), 3500);
  };

  return (
    <div className="birthday-main">
      <div className="birthday-bg" />

      <AnimatePresence>{confettiPop && <ConfettiBurst />}</AnimatePresence>

      <motion.div
        className="birthday-header"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.4 }}
      >
        <h1 className="birthday-title">
          <span className="title-word">Happy</span>{" "}
          <span className="title-word glow">17th</span>{" "}
          <span className="title-word">Birthday!</span>
        </h1>
        <p className="birthday-subtitle">May your day be as sweet as ice cream 🍦</p>
      </motion.div>

      <button className="music-toggle" onClick={toggleMusic} title={musicPlaying ? "Pause music" : "Play music"}>
        <motion.div
          animate={musicPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={musicPlaying ? { duration: 4, repeat: Infinity, ease: "linear" } : {}}
        >
          {musicPlaying ? "🎵" : "🔇"}
        </motion.div>
      </button>

      <nav className="section-nav">
        {(["cake", "balloons", "notebook"] as const).map((s) => (
          <motion.button
            key={s}
            className={`nav-btn ${section === s ? "nav-btn-active" : ""}`}
            onClick={() => setSection(s)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
          >
            {s === "cake" ? "🎂 Cake" : s === "balloons" ? "🎈 Moments" : "📝 Message"}
          </motion.button>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        {section === "cake" && (
          <motion.div key="cake" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="section-content">
            <Cake candlesLit={candlesLit} onBlow={blowCandles} />
          </motion.div>
        )}
        {section === "balloons" && (
          <motion.div key="balloons" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="section-content">
            <Balloons photos={PHOTOS} labels={PHOTO_LABELS} />
          </motion.div>
        )}
        {section === "notebook" && (
          <motion.div key="notebook" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="section-content">
            <Notebook />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ConfettiBurst() {
  const pieces = Array.from({ length: 70 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ["#FF85A2", "#FFD700", "#B5E8FF", "#C8A2C8", "#90EE90", "#FFB347", "#FF6B9D", "#87CEEB"][i % 8],
    delay: Math.random() * 0.6,
    size: 6 + Math.random() * 10,
  }));

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.x}%`, backgroundColor: p.color, width: p.size, height: p.size, borderRadius: Math.random() > 0.5 ? "50%" : "2px" }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: window.innerHeight + 100, opacity: [1, 1, 0], rotate: 360 * (Math.random() > 0.5 ? 1 : -1), x: (Math.random() - 0.5) * 220 }}
          transition={{ duration: 2.8, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
