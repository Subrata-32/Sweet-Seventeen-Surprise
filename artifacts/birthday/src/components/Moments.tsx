import { motion } from "framer-motion";

interface Props { photos: string[]; labels: string[]; }

const COLORS = ["#F9A8D4","#FCD34D","#86EFAC","#A5B4FC","#FCA5A5","#6EE7B7","#FDE68A","#BAE6FD","#DDD6FE"];

interface BallData { id:number; x:number; color:string; delay:number; dur:number; size:number; photo?:string; sway:number; }

function makeBalloons(photos: string[]): BallData[] {
  return Array.from({ length:12 }, (_,i) => ({
    id:i, x:4+(i/12)*92+(i%3===0?2:-2),
    color: COLORS[i % COLORS.length],
    delay:(i/12)*6,
    dur:9+(i%5)*1.5,
    size: i < photos.length ? 84 : 50+(i%3)*12,
    photo: photos[i],
    sway:18+(i%5)*9,
  }));
}

function Balloon({ b }: { b: BallData }) {
  const h = b.size * 1.15;
  const vH = typeof window !== "undefined" ? window.innerHeight : 800;
  return (
    <motion.div className="balloon-item" style={{ left:`${b.x}%`, bottom:-(h+80) }}
      animate={{ y:[0,-(vH+320)], x:[0,b.sway,-b.sway,b.sway*0.5,0] }}
      transition={{
        y:{ duration:b.dur, delay:b.delay, repeat:Infinity, ease:"linear" },
        x:{ duration:b.dur*0.55, delay:b.delay, repeat:Infinity, ease:"easeInOut" },
      }}
    >
      <div style={{
        width:b.size, height:h, overflow:"hidden", position:"relative",
        borderRadius:"50% 50% 50% 50% / 45% 45% 55% 55%",
        background: b.photo ? `url(${b.photo}) center/cover` : b.color,
        boxShadow:`inset -5px -5px 12px rgba(0,0,0,0.1), inset 4px 4px 10px rgba(255,255,255,0.3)`,
      }}>
        {!b.photo && (
          <div style={{ position:"absolute", top:"15%", left:"18%", width:"26%", height:"26%",
            background:"rgba(255,255,255,0.42)", borderRadius:"50%" }} />
        )}
      </div>
      <div style={{ width:8, height:8, borderRadius:"50%", backgroundColor:b.color, margin:"1px auto 0" }} />
      <div style={{ width:1.5, height:60, background:"rgba(160,114,140,0.35)", margin:"0 auto" }} />
    </motion.div>
  );
}

export default function Moments({ photos, labels }: Props) {
  const balloons = makeBalloons(photos);
  return (
    <div className="moments-wrap">
      <div className="balloons-stage">
        {balloons.map(b => <Balloon key={b.id} b={b} />)}
        <div className="ground-strip">Every memory with you is a treasure &nbsp;💖</div>
      </div>

      <motion.div className="photo-grid"
        initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
      >
        {photos.map((photo, i) => (
          <motion.div key={i} className="photo-frame"
            initial={{ scale:0.88, opacity:0 }}
            animate={{ scale:1, opacity:1 }}
            transition={{ delay:0.15+i*0.06, type:"spring", bounce:0.3 }}
            whileHover={{ scale:1.05, rotate:i%2===0?1.5:-1.5, zIndex:10 }}
          >
            <img src={photo} alt={labels[i]} className="photo-img" />
            <div className="photo-caption">{labels[i]}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
