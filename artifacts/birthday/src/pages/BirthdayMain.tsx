import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Cake from "../components/Cake";
import Moments from "../components/Moments";
import Notebook from "../components/Notebook";
import { playHappyBirthday } from "../utils/music";

type Stage = "cake" | "moments" | "message";

const PHOTOS = [
  "/photo1.jpg","/photo2.png","/photo3.jpg","/photo4.jpg","/photo5.jpg",
  "/photo7.jpg","/photo8.jpg","/photo9.jpg","/photo10.jpg",
];
const LABELS = [
  "Always radiant","Tiny wonder","Glow queen","Big smiles",
  "Family love","Elegance","Laid-back","Little champ","Night vibes",
];

const Sprinkle = ({ style }: { style: React.CSSProperties }) => (
  <div className="ic-sprinkle" style={{ width:44, height:11, ...style }} />
);

export default function BirthdayMain() {
  const [stage, setStage] = useState<Stage>("cake");
  const [candlesLit, setCandlesLit] = useState(true);
  const [showMomentsBtn, setShowMomentsBtn] = useState(false);
  const [showMsgBtn, setShowMsgBtn] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const { stop } = playHappyBirthday();
    stopRef.current = stop;
    setMusicOn(true);
    return () => stop();
  }, []);

  const toggleMusic = () => {
    if (musicOn && stopRef.current) {
      stopRef.current(); stopRef.current = null; setMusicOn(false);
    } else {
      const { stop } = playHappyBirthday();
      stopRef.current = stop; setMusicOn(true);
    }
  };

  const blowCandles = () => {
    setCandlesLit(false);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3500);
    setTimeout(() => setShowMomentsBtn(true), 2200);
  };

  const goMoments = () => {
    setStage("moments");
    setShowMomentsBtn(false);
    setTimeout(() => setShowMsgBtn(true), 12000);
  };

  const sprinkles = [
    { top:"5%",  left:"2%",  backgroundColor:"#FBCFE8", transform:"rotate(-30deg)" },
    { top:"12%", right:"3%", backgroundColor:"#A7F3D0", transform:"rotate(20deg)"  },
    { top:"55%", left:"1%",  backgroundColor:"#FDE68A", transform:"rotate(45deg)"  },
    { bottom:"8%", right:"2%", backgroundColor:"#BFDBFE", transform:"rotate(-15deg)" },
    { top:"78%", left:"3%",  backgroundColor:"#FBCFE8", transform:"rotate(60deg)"  },
    { top:"38%", right:"1%", backgroundColor:"#FCD34D", transform:"rotate(-45deg)" },
    { top:"25%", left:"4%",  backgroundColor:"#DDD6FE", transform:"rotate(10deg)"  },
    { bottom:"22%", right:"4%", backgroundColor:"#A7F3D0", transform:"rotate(35deg)" },
  ];

  return (
    <div className="birthday-main">
      <div className="ic-bg" />
      {sprinkles.map((s,i) => <Sprinkle key={i} style={s} />)}

      {["🍦","🍧","🍨","🍡","✨","🌸"].map((e,i) => (
        <motion.div key={i} className="deco-float"
          style={{ top:`${8+(i*15)%78}%`, left:i%2===0?`${1+(i*8)%8}%`:undefined, right:i%2!==0?`${1+(i*6)%8}%`:undefined }}
          animate={{ y:[-10,10,-10] }} transition={{ duration:4+i*0.6, repeat:Infinity, ease:"easeInOut" }}
        >{e}</motion.div>
      ))}

      <AnimatePresence>{confetti && <ConfettiBurst />}</AnimatePresence>

      {/* Header */}
      <motion.div className="bd-header"
        initial={{ y:-30, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ type:"spring", bounce:0.3 }}
      >
        <h1 className="bd-title">
          <span className="rose">Happy </span>
          <span className="gold">17th </span>
          <span className="rose">Birthday!</span>
        </h1>
        <p className="bd-sub">May every moment be as sweet as your favourite ice cream 🍦</p>
      </motion.div>

      {/* Back button */}
      <AnimatePresence>
        {stage !== "cake" && (
          <motion.button
            className="back-fab"
            onClick={() => setStage(stage === "message" ? "moments" : "cake")}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            title="Go back"
          >
            ← Back
          </motion.button>
        )}
      </AnimatePresence>

      {/* Music FAB */}
      <button className="music-fab" onClick={toggleMusic} title={musicOn?"Pause":"Play"}>
        <motion.span
          animate={musicOn ? { rotate:360 } : { rotate:0 }}
          transition={musicOn ? { duration:4, repeat:Infinity, ease:"linear" } : {}}
          style={{ display:"block" }}
        >
          {musicOn ? "🎵" : "🔇"}
        </motion.span>
      </button>

      {/* Stage content */}
      <div className="bd-section">
        <AnimatePresence mode="wait">

          {stage === "cake" && (
            <motion.div key="cake"
              initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-24 }}
            >
              <h2 className="section-title">Make a Wish ✨</h2>
              <p className="section-sub">All 17 candles are lit just for you</p>
              <Cake candlesLit={candlesLit} onBlow={blowCandles} />

              <AnimatePresence>
                {showMomentsBtn && (
                  <motion.div className="next-btn-wrap"
                    initial={{ opacity:0, scale:0.85 }} animate={{ opacity:1, scale:1 }}
                    exit={{ opacity:0 }} transition={{ type:"spring", bounce:0.45 }}
                  >
                    <motion.button className="next-btn"
                      onClick={goMoments}
                      animate={{ boxShadow:["0 8px 28px rgba(236,72,153,0.3)","0 8px 40px rgba(236,72,153,0.55)","0 8px 28px rgba(236,72,153,0.3)"] }}
                      transition={{ duration:1.6, repeat:Infinity }}
                      whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
                    >
                      <span>See Your Moments</span>
                      <span>🎈</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {stage === "moments" && (
            <motion.div key="moments"
              initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-24 }}
            >
              <h2 className="section-title">Your Beautiful Journey</h2>
              <p className="section-sub">Every memory is a treasure worth keeping</p>
              <Moments photos={PHOTOS} labels={LABELS} />

              <AnimatePresence>
                {showMsgBtn && (
                  <motion.div className="next-btn-wrap"
                    initial={{ opacity:0, scale:0.85 }} animate={{ opacity:1, scale:1 }}
                    exit={{ opacity:0 }} transition={{ type:"spring", bounce:0.45 }}
                  >
                    <motion.button className="next-btn next-btn-gold"
                      onClick={() => setStage("message")}
                      animate={{ boxShadow:["0 8px 28px rgba(217,119,6,0.3)","0 8px 40px rgba(217,119,6,0.55)","0 8px 28px rgba(217,119,6,0.3)"] }}
                      transition={{ duration:1.6, repeat:Infinity }}
                      whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
                    >
                      <span>Read a Special Message</span>
                      <span>💌</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {stage === "message" && (
            <motion.div key="message"
              initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-24 }}
            >
              <h2 className="section-title">A Message From the Heart</h2>
              <p className="section-sub">Written just for you, with all the love in the world</p>
              <Notebook />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}

function ConfettiBurst() {
  const pieces = Array.from({ length:70 }, (_,i) => ({
    id:i, x:Math.random()*100,
    color:["#F9A8D4","#FCD34D","#A7F3D0","#DDD6FE","#86EFAC","#FDE68A","#FBCFE8","#BAE6FD"][i%8],
    delay:Math.random()*0.6, size:6+Math.random()*9,
  }));
  return (
    <div className="confetti-container">
      {pieces.map(p => (
        <motion.div key={p.id} className="confetti-piece"
          style={{ left:`${p.x}%`, backgroundColor:p.color, width:p.size, height:p.size,
            borderRadius:Math.random()>0.5?"50%":"3px" }}
          initial={{ y:-20, opacity:1, rotate:0 }}
          animate={{ y:window.innerHeight+120, opacity:[1,1,0], rotate:360*(Math.random()>0.5?1:-1), x:(Math.random()-0.5)*220 }}
          transition={{ duration:2.8, delay:p.delay, ease:"easeIn" }}
        />
      ))}
    </div>
  );
}
