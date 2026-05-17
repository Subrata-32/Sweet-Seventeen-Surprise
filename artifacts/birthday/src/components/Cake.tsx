import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onBlown: () => void; }

const CANDLE_COLORS = ["#F472B6","#FCD34D","#86EFAC","#A5B4FC","#FCA5A5","#6EE7B7","#C4B5FD"];

function Candle({ lit, index }: { lit: boolean; index: number }) {
  return (
    <div className="candle-wrapper">
      <AnimatePresence>
        {lit && (
          <motion.div className="flame"
            initial={{ scaleY:0, opacity:0 }}
            animate={{ scaleY:[1,1.18,0.92,1.1,1], opacity:1 }}
            exit={{ scaleY:0, opacity:0, transition:{ duration:0.25 } }}
            transition={{ duration:0.3, scaleY:{ duration:1.4, repeat:Infinity } }}
            style={{ originY:1 }}
          >
            <div className="flame-outer" />
            <div className="flame-inner" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="candle-body" style={{ backgroundColor: CANDLE_COLORS[index % CANDLE_COLORS.length] }} />
    </div>
  );
}

export default function Cake({ onBlown }: Props) {
  // Each mount always starts with candles lit
  const [candlesLit, setCandlesLit] = useState(true);
  const [blown, setBlown] = useState(false);

  const blow = () => {
    if (blown) return;
    setCandlesLit(false);
    setBlown(true);
    onBlown();
  };

  return (
    <div className="cake-wrap">
      <div className="candles-row">
        {Array.from({ length:17 }, (_,i) => (
          <motion.div key={i}
            initial={{ scaleY:0 }} animate={{ scaleY:1 }}
            transition={{ delay:i*0.04, type:"spring", bounce:0.55 }}
            style={{ originY:1 }}
          >
            <Candle lit={candlesLit} index={i} />
          </motion.div>
        ))}
      </div>

      <motion.div className="cake-body"
        initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}
        transition={{ delay:0.4, type:"spring", bounce:0.3 }}
      >
        <div className="cake-tier tier-1" style={{ position:"relative" }}>
          <div className="drip-bar" />
          <span>17</span>
        </div>
        <div className="cake-tier tier-2">
          {["🍓","🍒","🫐","🍓","🍒","🫐"].map((e,i) => <span key={i}>{e}</span>)}
        </div>
        <div className="cake-tier tier-3">
          {["✨","💖","🌸","💫","🌸","💖","✨"].map((e,i) => <span key={i}>{e}</span>)}
        </div>
        <div className="cake-plate" />
      </motion.div>

      <AnimatePresence mode="wait">
        {candlesLit ? (
          <motion.button key="blow" className="blow-btn"
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-16 }} transition={{ delay:0.7 }}
            onClick={blow} whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}
          >
            <span>💨</span> Blow the Candles!
          </motion.button>
        ) : (
          <motion.div key="wish" className="wish-card"
            initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
            transition={{ type:"spring", bounce:0.4, delay:0.2 }}
          >
            <div className="wish-emoji">🌟</div>
            <p className="wish-text">Your wish has been sent to the stars!</p>
            <p className="wish-sub">May every dream you have come true this year</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
