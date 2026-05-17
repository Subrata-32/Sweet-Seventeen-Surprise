import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  candlesLit: boolean;
  onBlow: () => void;
}

const CANDLE_COUNT = 17;

function Candle({ lit, index }: { lit: boolean; index: number }) {
  const colors = ["#FF85A2", "#FFD700", "#B5E8FF", "#C8A2C8", "#90EE90", "#FFB347", "#FF6B9D"];
  const color = colors[index % colors.length];

  return (
    <div className="candle-wrapper">
      <AnimatePresence>
        {lit && (
          <motion.div
            className="flame"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [1, 1.2, 0.9, 1.1, 1], opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.3, scaleY: { duration: 1.5, repeat: Infinity } }}
            style={{ originY: 1 }}
          >
            <div className="flame-outer" />
            <div className="flame-inner" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="candle-body" style={{ backgroundColor: color }} />
    </div>
  );
}

export default function Cake({ candlesLit, onBlow }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="cake-section">
      <motion.h2
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Make a Wish!
      </motion.h2>

      <div className="cake-container">
        <div className="candles-row">
          {Array.from({ length: CANDLE_COUNT }, (_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: i * 0.04, type: "spring", bounce: 0.6 }}
              style={{ originY: 1 }}
            >
              <Candle lit={candlesLit} index={i} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="cake-body"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", bounce: 0.3 }}
        >
          <div className="cake-top-layer">
            <div className="frosting-drip" />
            <div className="cake-top-text">17</div>
          </div>
          <div className="cake-middle-layer">
            <div className="cake-deco">
              {["🍓", "🍒", "🫐", "🍓", "🍒"].map((e, i) => (
                <span key={i}>{e}</span>
              ))}
            </div>
          </div>
          <div className="cake-bottom-layer">
            <div className="cake-base-deco">
              {["✨", "💖", "✨", "💖", "✨"].map((e, i) => (
                <span key={i}>{e}</span>
              ))}
            </div>
          </div>
          <div className="cake-plate" />
        </motion.div>
      </div>

      <AnimatePresence>
        {candlesLit ? (
          <motion.button
            className="blow-btn"
            onClick={onBlow}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              animate={hovered ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              💨
            </motion.span>{" "}
            Blow the Candles!
          </motion.button>
        ) : (
          <motion.div
            className="wish-text"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <div className="wish-emoji">🌟</div>
            <p>Your wish has been sent to the stars!</p>
            <p className="wish-sub">May all your dreams come true this year</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="age-badge"
        initial={{ rotate: -10, opacity: 0 }}
        animate={{ rotate: [-3, 3, -3], opacity: 1 }}
        transition={{ opacity: { delay: 0.8 }, rotate: { duration: 2, repeat: Infinity } }}
      >
        <span>17</span>
        <span className="age-label">years of</span>
        <span>amazing!</span>
      </motion.div>
    </div>
  );
}
