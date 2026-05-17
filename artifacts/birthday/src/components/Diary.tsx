import { motion, AnimatePresence } from "framer-motion";

interface Props { onClose: () => void; }

const MESSAGE = `Happy Birthday thubli .... sorry re aitee parsi na 🥺 I promise next birthday te aimu ...

You are the besetest and cutest niece ever .... your bhaigna loves you so muchhhh .....

R kita party diss .... R shun tui best no matter what ....

Krure I mean keure nijer alo nibhaite dis naa 🌟

R please i know boro oi gesos but sob smy eirkm thakiss pleaseeeeeeeeeeeeeeeeeeeee 💖`;

export default function Diary({ onClose }: Props) {
  return (
    <motion.div
      style={{
        position: "fixed", inset: 0, zIndex: 300,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "clamp(12px, 4vw, 40px)",
        background: "rgba(30, 10, 20, 0.6)",
        backdropFilter: "blur(6px)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Diary book */}
      <motion.div
        style={{
          width: "min(720px, 96vw)",
          maxHeight: "92vh",
          display: "flex",
          borderRadius: 8,
          overflow: "hidden",
          boxShadow: "0 40px 120px rgba(0,0,0,0.55), 0 8px 32px rgba(0,0,0,0.3)",
        }}
        initial={{ scale: 0.7, rotateY: -25, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.7, rotateY: 25, opacity: 0 }}
        transition={{ type: "spring", duration: 0.65, bounce: 0.25 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Left spine / cover */}
        <div style={{
          width: "clamp(28px, 6vw, 52px)", flexShrink: 0,
          background: "linear-gradient(to bottom, #7C2D5A, #4C1033, #7C2D5A)",
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: 6, paddingBlock: 16,
        }}>
          {/* Spine embossing */}
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{
              width: "60%", height: 2,
              background: "rgba(255,200,200,0.2)",
              borderRadius: 2,
            }} />
          ))}
          <div style={{
            writingMode: "vertical-rl", transform: "rotate(180deg)",
            color: "rgba(255,200,200,0.5)", fontSize: "clamp(0.55rem, 1.5vw, 0.75rem)",
            fontFamily: "'Playfair Display', serif", fontStyle: "italic",
            letterSpacing: 2, margin: "auto",
          }}>My Diary</div>
        </div>

        {/* Page area */}
        <div style={{
          flex: 1, overflowY: "auto",
          background: "#FFFEF7",
          backgroundImage: `
            repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(180,210,230,0.4) 31px, rgba(180,210,230,0.4) 32px),
            linear-gradient(to right, #FFEFEF 0px, #FFEFEF 3px, transparent 3px)
          `,
          position: "relative",
          padding: "clamp(20px, 5vw, 40px) clamp(20px, 6vw, 52px)",
        }}>
          {/* Top decorative header */}
          <div style={{ textAlign: "center", marginBottom: "clamp(12px, 3vw, 24px)" }}>
            <motion.div
              style={{ fontSize: "clamp(1.6rem, 5vw, 2.4rem)" }}
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >🌸</motion.div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.1rem, 4vw, 1.7rem)",
              fontStyle: "italic", color: "#7C2D5A",
              margin: "6px 0 4px",
            }}>Birthday Wishes</h2>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #E9B8CC)" }} />
              <span style={{ color: "#E9B8CC", fontSize: "0.8rem" }}>♥</span>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, #E9B8CC)" }} />
            </div>
          </div>

          {/* Message text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "clamp(0.92rem, 2.5vw, 1.08rem)",
              color: "#3D1A1A", lineHeight: "32px",
              whiteSpace: "pre-wrap", textAlign: "left",
            }}>{MESSAGE}</p>
          </motion.div>

          {/* Footer signature */}
          <motion.div
            style={{ marginTop: "clamp(16px, 4vw, 32px)", textAlign: "right" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          >
            <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
              <div style={{ height: 1, width: 80, background: "#E9B8CC" }} />
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic", color: "#7C2D5A",
                fontSize: "clamp(0.85rem, 2.5vw, 1.05rem)",
              }}>With love, Bhaigna 💖</span>
            </div>
          </motion.div>

          {/* Doodle corner */}
          <div style={{
            position: "absolute", bottom: 12, left: 12,
            fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)", opacity: 0.35,
          }}>🌸 🍦 💕</div>
        </div>

        {/* Right page edge shadow */}
        <div style={{ width: 6, flexShrink: 0, background: "linear-gradient(to right, rgba(0,0,0,0.12), transparent)" }} />
      </motion.div>

      {/* Close button */}
      <motion.button
        style={{
          position: "fixed", top: "clamp(10px, 3vw, 24px)", right: "clamp(10px, 3vw, 24px)",
          width: "clamp(36px, 6vw, 48px)", height: "clamp(36px, 6vw, 48px)",
          borderRadius: "50%", border: "none",
          background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)",
          cursor: "pointer", fontSize: "clamp(1rem, 3vw, 1.3rem)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          color: "#7C2D5A", fontWeight: 700,
          zIndex: 310,
        }}
        onClick={onClose}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >✕</motion.button>
    </motion.div>
  );
}
