import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onSuccess: () => void; }

const KEYS = [["1","2","3"],["4","5","6"],["7","8","9"],["✕","0","⌫"]];

const Sprinkle = ({ style }: { style: React.CSSProperties }) => (
  <div className="ic-sprinkle" style={{ width: 40, height: 10, ...style }} />
);

export default function PasswordScreen({ onSuccess }: Props) {
  const [pin, setPin] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleKey = (key: string) => {
    if (success) return;
    if (key === "✕") { setPin([]); return; }
    if (key === "⌫") { setPin(p => p.slice(0,-1)); return; }
    if (pin.length >= 4) return;
    const next = [...pin, key];
    setPin(next);
    if (next.length === 4) {
      if (next.join("") === "2006") {
        setSuccess(true);
        setTimeout(onSuccess, 900);
      } else {
        setError(true); setShake(true);
        setTimeout(() => { setShake(false); setError(false); setPin([]); }, 700);
      }
    }
  };

  const sprinkles = [
    { top:"8%",  left:"6%",  backgroundColor:"#FBCFE8", transform:"rotate(-30deg)" },
    { top:"15%", right:"8%", backgroundColor:"#A7F3D0", transform:"rotate(20deg)"  },
    { top:"70%", left:"4%",  backgroundColor:"#FDE68A", transform:"rotate(45deg)"  },
    { bottom:"12%", right:"5%", backgroundColor:"#BFDBFE", transform:"rotate(-15deg)" },
    { top:"45%", left:"2%",  backgroundColor:"#FBCFE8", transform:"rotate(60deg)"  },
    { top:"30%", right:"3%", backgroundColor:"#FDE68A", transform:"rotate(-45deg)" },
  ];

  return (
    <div className="pw-screen">
      <div className="ic-bg" />
      {sprinkles.map((s,i) => <Sprinkle key={i} style={s} />)}

      {["🍦","🍧","🌸","✨","🎀","🍨"].map((e,i) => (
        <motion.div key={i} className="deco-float"
          style={{ top:`${12+(i*14)%74}%`, left:i%2===0?`${3+(i*9)%10}%`:undefined, right:i%2!==0?`${3+(i*7)%10}%`:undefined }}
          animate={{ y:[-8,8,-8], rotate:[-5,5,-5] }}
          transition={{ duration:3.5+i*0.5, repeat:Infinity, ease:"easeInOut" }}
        >{e}</motion.div>
      ))}

      <motion.div className="pw-card"
        initial={{ y:40, opacity:0, scale:0.92 }}
        animate={{ y:0, opacity:1, scale:1 }}
        transition={{ type:"spring", duration:0.7, bounce:0.3 }}
      >
        <motion.div className="pw-scoop"
          animate={{ y:[-4,4,-4] }} transition={{ duration:3, repeat:Infinity, ease:"easeInOut" }}
        >
          <svg viewBox="0 0 110 140" fill="none" width="88" height="108">
            <circle cx="55" cy="42" r="32" fill="url(#s1)" />
            <circle cx="34" cy="52" r="22" fill="url(#s2)" />
            <circle cx="76" cy="52" r="22" fill="url(#s3)" />
            <ellipse cx="44" cy="34" rx="9" ry="9" fill="white" opacity="0.38" />
            <path d="M26 64 L55 134 L84 64 Z" fill="url(#s4)" />
            <path d="M26 64 L41 134 L55 64 Z" fill="rgba(0,0,0,0.06)" />
            <defs>
              <radialGradient id="s1" cx="38%" cy="33%" r="66%"><stop offset="0%" stopColor="#FDD5E9"/><stop offset="100%" stopColor="#F472B6"/></radialGradient>
              <radialGradient id="s2" cx="38%" cy="33%" r="66%"><stop offset="0%" stopColor="#CFFAFE"/><stop offset="100%" stopColor="#67E8F9"/></radialGradient>
              <radialGradient id="s3" cx="38%" cy="33%" r="66%"><stop offset="0%" stopColor="#FEF3C7"/><stop offset="100%" stopColor="#FCD34D"/></radialGradient>
              <linearGradient id="s4" x1="55" y1="64" x2="55" y2="134" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#FDE68A"/><stop offset="100%" stopColor="#D97706"/></linearGradient>
            </defs>
          </svg>
        </motion.div>

        <h1 className="pw-title">Birthday Surprise</h1>
        <p className="pw-sub">Enter the 4-digit secret code</p>

        <motion.div className="pin-dots"
          animate={shake ? { x:[-14,14,-11,11,-7,7,0] } : { x:0 }}
          transition={{ duration:0.5 }}
        >
          {[0,1,2,3].map(i => (
            <motion.div key={i}
              className={`pin-box ${i<pin.length ? (error?"pin-box-error":success?"pin-box-success":"pin-box-filled") : ""}`}
              animate={i<pin.length ? { scale:[1,1.12,1] } : { scale:1 }}
              transition={{ duration:0.2 }}
            >
              {i<pin.length && (
                <motion.div className="pin-dot"
                  initial={{ scale:0 }} animate={{ scale:1 }}
                  transition={{ type:"spring", bounce:0.7 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        <div className="pw-msg">
          <AnimatePresence mode="wait">
            {error && <motion.p key="e" className="pw-error" initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0}}>Wrong code — try again!</motion.p>}
            {success && <motion.p key="s" className="pw-success" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}>Welcome! 🎉</motion.p>}
          </AnimatePresence>
        </div>

        <div className="numpad">
          {KEYS.map((row,ri) => (
            <div key={ri} className="numpad-row">
              {row.map(key => (
                <motion.button key={key}
                  className={`numpad-key ${key==="✕"?"numpad-key-clear":key==="⌫"?"numpad-key-back":""}`}
                  onClick={() => handleKey(key)}
                  whileTap={{ scale:0.9 }} disabled={success}
                >{key}</motion.button>
              ))}
            </div>
          ))}
        </div>

        <p className="pw-hint">Hint: The year she came into this world 🌟</p>
      </motion.div>
    </div>
  );
}
