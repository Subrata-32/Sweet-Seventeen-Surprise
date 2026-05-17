import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onSuccess: () => void;
}

const IceCreamIcon = () => (
  <svg viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-28">
    <ellipse cx="40" cy="38" rx="28" ry="28" fill="#FFB5C8" />
    <ellipse cx="40" cy="38" rx="28" ry="28" fill="url(#scoop1)" />
    <ellipse cx="28" cy="44" rx="18" ry="18" fill="#B5E8FF" />
    <ellipse cx="54" cy="44" rx="18" ry="18" fill="#FFDAB9" />
    <path d="M16 52 L40 110 L64 52 Z" fill="#F9C784" />
    <path d="M16 52 L28 110 L40 52 Z" fill="#F5B347" opacity="0.4" />
    <path d="M40 52 L52 110 L64 52 Z" fill="#F5B347" opacity="0.4" />
    <circle cx="33" cy="30" r="5" fill="white" opacity="0.5" />
    <circle cx="48" cy="38" r="3" fill="white" opacity="0.4" />
    <defs>
      <radialGradient id="scoop1" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#FFD6E7" />
        <stop offset="100%" stopColor="#FF85A2" />
      </radialGradient>
    </defs>
  </svg>
);

const FloatingEmoji = ({ emoji, style }: { emoji: string; style: React.CSSProperties }) => (
  <motion.div
    className="absolute text-3xl pointer-events-none select-none"
    style={style}
    animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
    transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
  >
    {emoji}
  </motion.div>
);

export default function PasswordScreen({ onSuccess }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "2006") {
      onSuccess();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setTimeout(() => setError(false), 2000);
      setPassword("");
    }
  };

  const floaters = [
    { emoji: "🍦", style: { top: "8%", left: "5%" } },
    { emoji: "🍧", style: { top: "15%", right: "8%" } },
    { emoji: "🍨", style: { top: "70%", left: "4%" } },
    { emoji: "🍡", style: { bottom: "10%", right: "6%" } },
    { emoji: "✨", style: { top: "40%", left: "2%" } },
    { emoji: "💖", style: { top: "55%", right: "3%" } },
    { emoji: "🌸", style: { top: "25%", left: "12%" } },
    { emoji: "🎀", style: { bottom: "20%", left: "8%" } },
  ];

  return (
    <div className="password-screen">
      <div className="password-bg" />
      {floaters.map((f, i) => (
        <FloatingEmoji key={i} emoji={f.emoji} style={f.style} />
      ))}

      <motion.div
        className="password-card"
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.8, bounce: 0.4 }}
      >
        <motion.div
          className="ice-cream-top"
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <IceCreamIcon />
        </motion.div>

        <h1 className="password-title">Secret Garden</h1>
        <p className="password-subtitle">Enter the magic word to reveal your surprise</p>

        <motion.form
          onSubmit={handleSubmit}
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="input-wrapper">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password..."
              className={`password-input ${error ? "input-error" : ""}`}
              maxLength={10}
            />
            <span className="input-icon">🔑</span>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                className="error-msg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Oops! Wrong password, try again
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            className="unlock-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Unlock the Surprise</span>
            <span className="btn-emoji">🎁</span>
          </motion.button>
        </motion.form>

        <p className="hint-text">Hint: The year she came into this world</p>
      </motion.div>
    </div>
  );
}
