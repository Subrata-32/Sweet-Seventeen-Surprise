import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onSuccess: () => void;
}

const KEYS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["✕", "0", "⌫"],
];

export default function PasswordScreen({ onSuccess }: Props) {
  const [pin, setPin] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleKey = (key: string) => {
    if (key === "✕") {
      setPin([]);
      return;
    }
    if (key === "⌫") {
      setPin((p) => p.slice(0, -1));
      return;
    }
    if (pin.length >= 4) return;

    const next = [...pin, key];
    setPin(next);

    if (next.length === 4) {
      const value = next.join("");
      if (value === "2006") {
        setSuccess(true);
        setTimeout(() => onSuccess(), 900);
      } else {
        setError(true);
        setShake(true);
        setTimeout(() => {
          setShake(false);
          setError(false);
          setPin([]);
        }, 700);
      }
    }
  };

  return (
    <div className="pw-screen">
      <div className="pw-bg" />

      {/* Floating decorations */}
      {["🍦", "🍧", "🍨", "🎀", "✨", "💖", "🌸", "🍡"].map((e, i) => (
        <motion.div
          key={i}
          className="pw-float"
          style={{
            top: `${10 + (i * 11) % 80}%`,
            left: i % 2 === 0 ? `${3 + (i * 7) % 12}%` : undefined,
            right: i % 2 !== 0 ? `${3 + (i * 5) % 12}%` : undefined,
          }}
          animate={{ y: [-8, 8, -8], rotate: [-4, 4, -4] }}
          transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {e}
        </motion.div>
      ))}

      <motion.div
        className="pw-card"
        initial={{ y: 40, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.7, bounce: 0.35 }}
      >
        {/* Top illustration */}
        <motion.div
          className="pw-cone"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="90" height="110">
            <circle cx="50" cy="40" r="30" fill="url(#g1)" />
            <circle cx="32" cy="48" r="20" fill="url(#g2)" />
            <circle cx="68" cy="48" r="20" fill="url(#g3)" />
            <ellipse cx="38" cy="32" rx="8" ry="8" fill="white" opacity="0.4" />
            <path d="M22 58 L50 122 L78 58 Z" fill="url(#g4)" />
            <path d="M22 58 L36 122 L50 58 Z" fill="rgba(0,0,0,0.07)" />
            <defs>
              <radialGradient id="g1" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFD6E7" />
                <stop offset="100%" stopColor="#FF85A2" />
              </radialGradient>
              <radialGradient id="g2" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#D6F0FF" />
                <stop offset="100%" stopColor="#87CEEB" />
              </radialGradient>
              <radialGradient id="g3" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFF3D6" />
                <stop offset="100%" stopColor="#FFDAB9" />
              </radialGradient>
              <linearGradient id="g4" x1="50" y1="58" x2="50" y2="122" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F9C784" />
                <stop offset="100%" stopColor="#E8A850" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        <h1 className="pw-title">Birthday Surprise</h1>
        <p className="pw-sub">Enter the 4-digit secret code</p>

        {/* PIN dots */}
        <motion.div
          className="pin-dots"
          animate={shake ? { x: [-12, 12, -10, 10, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={`pin-box ${i < pin.length ? (error ? "pin-box-error" : success ? "pin-box-success" : "pin-box-filled") : ""}`}
              animate={i < pin.length ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {i < pin.length ? (
                <motion.div
                  className="pin-dot"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.6 }}
                />
              ) : null}
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.p
              className="pw-error"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              Wrong code, try again!
            </motion.p>
          )}
          {success && (
            <motion.p
              className="pw-success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              ✓ Welcome!
            </motion.p>
          )}
        </AnimatePresence>

        {/* Numpad */}
        <div className="numpad">
          {KEYS.map((row, ri) => (
            <div key={ri} className="numpad-row">
              {row.map((key) => (
                <motion.button
                  key={key}
                  className={`numpad-key ${key === "✕" ? "numpad-key-clear" : key === "⌫" ? "numpad-key-back" : ""}`}
                  onClick={() => handleKey(key)}
                  whileHover={{ scale: 1.07, backgroundColor: key.match(/\d/) ? "rgba(255,133,162,0.15)" : undefined }}
                  whileTap={{ scale: 0.92 }}
                  disabled={success}
                >
                  {key}
                </motion.button>
              ))}
            </div>
          ))}
        </div>

        <p className="pw-hint">Hint: The year she was born</p>
      </motion.div>
    </div>
  );
}
