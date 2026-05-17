import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props { onBlown: () => void; }

const CANDLE_COLORS = [
  "#F472B6","#FCD34D","#86EFAC","#A5B4FC","#FCA5A5",
  "#6EE7B7","#C4B5FD","#F9A8D4","#FDE68A","#BAE6FD",
];

function Candle({ lit, index }: { lit: boolean; index: number }) {
  const color = CANDLE_COLORS[index % CANDLE_COLORS.length];
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:0 }}>
      <AnimatePresence>
        {lit && (
          <motion.div
            initial={{ scaleY:0, opacity:0 }} style={{ originY:1 }}
            animate={{ scaleY:1, opacity:1 }}
            exit={{ scaleY:0, opacity:0, transition:{ duration:0.2 } }}
            transition={{ duration:0.25 }}
          >
            {/* Outer flame */}
            <motion.div
              style={{
                width:10, height:18, margin:"0 auto",
                background:"linear-gradient(to top, #FCD34D, #FB923C, #EF4444)",
                borderRadius:"50% 50% 30% 30% / 40% 40% 60% 60%",
                boxShadow:"0 0 10px rgba(251,146,60,0.9), 0 0 20px rgba(251,146,60,0.5)",
                position:"relative", overflow:"hidden",
              }}
              animate={{ scaleY:[1,1.25,0.9,1.15,1], scaleX:[1,0.85,1,0.9,1] }}
              transition={{ duration:1.2, repeat:Infinity, ease:"easeInOut" }}
            >
              {/* inner white */}
              <div style={{
                position:"absolute", bottom:2, left:"50%", transform:"translateX(-50%)",
                width:5, height:10,
                background:"linear-gradient(to top, white, #FEF9C3)",
                borderRadius:"50% 50% 30% 30% / 40% 40% 60% 60%",
              }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Candle body */}
      <div style={{
        width:8, height:32, borderRadius:"2px 2px 1px 1px",
        background:`linear-gradient(to right, ${color}, white 40%, ${color})`,
        boxShadow:"inset -2px 0 4px rgba(0,0,0,0.15)",
        position:"relative", overflow:"hidden",
        flexShrink: 0,
      }}>
        {/* Wax drip */}
        <div style={{
          position:"absolute", top:0, left:"50%", transform:"translateX(-50%)",
          width:6, height:8,
          background:"rgba(255,255,255,0.6)",
          borderRadius:"0 0 50% 50%",
        }} />
        {/* Wick */}
        <div style={{ position:"absolute", top:-4, left:"50%", transform:"translateX(-50%)", width:1.5, height:5, background:"#7c2d12" }} />
      </div>
    </div>
  );
}

export default function Cake({ onBlown }: Props) {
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
      {/* Candle row */}
      <div className="candles-row" style={{ marginBottom: 0, zIndex:3, position:"relative" }}>
        {Array.from({ length:17 }, (_,i) => (
          <motion.div key={i}
            initial={{ scaleY:0 }} animate={{ scaleY:1 }}
            transition={{ delay:i*0.04, type:"spring", bounce:0.5 }}
            style={{ originY:1 }}
          >
            <Candle lit={candlesLit} index={i} />
          </motion.div>
        ))}
      </div>

      {/* CAKE BODY */}
      <motion.div
        style={{ width: "min(360px, 88vw)", margin:"0 auto", position:"relative" }}
        initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}
        transition={{ delay:0.35, type:"spring", bounce:0.28 }}
      >

        {/* === TOP TIER === */}
        <div style={{ position:"relative", marginBottom:0 }}>
          {/* Top surface */}
          <div style={{
            height:24, margin:"0 20px",
            background:"linear-gradient(to bottom, #FDE8F0, #FBC8DC)",
            borderRadius:"50% 50% 0 0 / 100% 100% 0 0",
            boxShadow:"0 -4px 12px rgba(251,114,153,0.3)",
          }} />
          {/* Side of top tier */}
          <div style={{
            height:80, margin:"0 16px",
            background:"linear-gradient(135deg, #FFB5D0 0%, #F472B6 40%, #DB2777 70%, #F472B6 100%)",
            borderRadius:"0 0 6px 6px",
            boxShadow:"inset -8px 0 20px rgba(0,0,0,0.12), inset 4px 0 10px rgba(255,255,255,0.2)",
            position:"relative", overflow:"hidden",
          }}>
            {/* Texture lines */}
            {[20,40,60,80].map(p => (
              <div key={p} style={{ position:"absolute", top:0, bottom:0, left:`${p}%`, width:1, background:"rgba(255,255,255,0.08)" }} />
            ))}
            {/* Number badge */}
            <div style={{
              position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
              fontFamily:"'Playfair Display', serif", fontSize:"2.2rem", fontWeight:700,
              fontStyle:"italic", color:"white", textShadow:"0 2px 8px rgba(0,0,0,0.25)",
              letterSpacing:"-1px",
            }}>17</div>
          </div>
          {/* Frosting drip top tier */}
          <FrostingDrip color="#FDE8F0" darkColor="#F9A8D4" margin={16} />
        </div>

        {/* === MIDDLE TIER === */}
        <div style={{ position:"relative", marginTop:0 }}>
          {/* Top surface */}
          <div style={{
            height:22, margin:"0 8px",
            background:"linear-gradient(to bottom, #D1FAE5, #6EE7B7)",
            borderRadius:"50% 50% 0 0 / 100% 100% 0 0",
          }} />
          <div style={{
            height:72, margin:"0 4px",
            background:"linear-gradient(135deg, #A7F3D0 0%, #34D399 40%, #059669 70%, #34D399 100%)",
            boxShadow:"inset -8px 0 20px rgba(0,0,0,0.1), inset 4px 0 10px rgba(255,255,255,0.2)",
            position:"relative", overflow:"hidden",
          }}>
            {[15,30,45,60,75].map(p => (
              <div key={p} style={{ position:"absolute", top:0, bottom:0, left:`${p}%`, width:1, background:"rgba(255,255,255,0.08)" }} />
            ))}
            {/* Berries decoration */}
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", gap:10, fontSize:"1.2rem" }}>
              {["🍓","🫐","🍒","🫐","🍓","🍒","🍓"].map((e,i) => <span key={i}>{e}</span>)}
            </div>
          </div>
          <FrostingDrip color="#D1FAE5" darkColor="#6EE7B7" margin={4} />
        </div>

        {/* === BOTTOM TIER === */}
        <div style={{ position:"relative", marginTop:0 }}>
          <div style={{
            height:20, margin:"0 0px",
            background:"linear-gradient(to bottom, #EDE9FE, #C4B5FD)",
            borderRadius:"50% 50% 0 0 / 100% 100% 0 0",
          }} />
          <div style={{
            height:64,
            background:"linear-gradient(135deg, #DDD6FE 0%, #8B5CF6 40%, #6D28D9 70%, #8B5CF6 100%)",
            boxShadow:"inset -8px 0 20px rgba(0,0,0,0.12), inset 4px 0 10px rgba(255,255,255,0.2)",
            position:"relative", overflow:"hidden",
          }}>
            {[12,25,38,50,62,75,88].map(p => (
              <div key={p} style={{ position:"absolute", top:0, bottom:0, left:`${p}%`, width:1, background:"rgba(255,255,255,0.07)" }} />
            ))}
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", gap:12, fontSize:"1.1rem" }}>
              {["💖","✨","🌸","💫","🌸","✨","💖"].map((e,i) => <span key={i}>{e}</span>)}
            </div>
          </div>
          <FrostingDrip color="#EDE9FE" darkColor="#A78BFA" margin={0} />
        </div>

        {/* === ROSETTES on top === */}
        <Rosettes />

        {/* === PLATE === */}
        <div style={{
          height:18, background:"linear-gradient(to bottom, #F3F4F6, #D1D5DB, #9CA3AF)",
          borderRadius:"50%", margin:"0 -28px",
          boxShadow:"0 8px 20px rgba(0,0,0,0.18), inset 0 -4px 8px rgba(0,0,0,0.1)",
        }} />
        {/* Plate shadow */}
        <div style={{
          height:10, background:"rgba(0,0,0,0.12)",
          borderRadius:"50%", margin:"4px -16px 0",
          filter:"blur(6px)",
        }} />
      </motion.div>

      {/* CTA */}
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

/* Frosting drip component */
function FrostingDrip({ color, darkColor, margin }: { color:string; darkColor:string; margin:number }) {
  const drips = [8,14,22,31,40,48,57,65,74,82,90];
  return (
    <div style={{ position:"relative", height:26, margin:`0 ${margin}px`, overflow:"visible", zIndex:2 }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:14, background:color, borderRadius:"0 0 4px 4px" }} />
      {drips.map((pos,i) => (
        <div key={i} style={{
          position:"absolute", top:0, left:`${pos}%`,
          width: 10 + (i%3)*4,
          height: 12 + (i%4)*6,
          background:`linear-gradient(to bottom, ${color}, ${darkColor})`,
          borderRadius:"0 0 50% 50%",
          boxShadow:`0 4px 6px rgba(0,0,0,0.08)`,
        }} />
      ))}
    </div>
  );
}

/* Rosette decorations on top tier */
function Rosettes() {
  const positions = [8,24,40,56,72,88];
  return (
    <div style={{
      position:"absolute", top:26, left:16, right:16,
      display:"flex", justifyContent:"space-around",
      pointerEvents:"none", zIndex:4,
    }}>
      {positions.map((_, i) => (
        <motion.div key={i}
          animate={{ scale:[1,1.08,1], rotate:[0,5,-5,0] }}
          transition={{ duration:2.5+i*0.3, repeat:Infinity, delay:i*0.2 }}
        >
          <svg width="18" height="18" viewBox="0 0 20 20">
            {[0,60,120,180,240,300].map((deg,j) => (
              <ellipse key={j}
                cx={10 + 5*Math.cos(deg*Math.PI/180)}
                cy={10 + 5*Math.sin(deg*Math.PI/180)}
                rx="4" ry="3"
                fill={["#FBCFE8","#FDE68A","#A7F3D0","#DDD6FE","#BAE6FD","#FCA5A5"][i%6]}
                opacity="0.9"
                transform={`rotate(${deg}, ${10 + 5*Math.cos(deg*Math.PI/180)}, ${10 + 5*Math.sin(deg*Math.PI/180)})`}
              />
            ))}
            <circle cx="10" cy="10" r="3" fill="white" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
