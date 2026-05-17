import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PRESET = `Happy Birthday thubli .... sorry re aitee parsi na 🥺 I promise next birthday te aimu ...

You are the besetest and cutest niece ever .... your bhaigna loves you so muchhhh .....

R kita party diss .... R shun tui best no matter what ....

Krure I mean keure nijer alo nibhaite dis naa 🌟

R please i know boro oi gesos but sob smy eirkm thakiss pleaseeeeeeeeeeeeeeeeeeeee 💖`;

export default function Notebook() {
  const [message, setMessage] = useState(PRESET);
  const [saved, setSaved] = useState(true);
  const [savedMsg, setSavedMsg] = useState(PRESET);

  const save = () => { if (!message.trim()) return; setSavedMsg(message); setSaved(true); };
  const edit = () => setSaved(false);

  return (
    <div className="msg-wrap">
      <motion.div className="notebook-card"
        initial={{ y:24, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ type:"spring", duration:0.7, bounce:0.25 }}
      >
        <div className="nb-row" style={{ display:"flex" }}>
          <div className="nb-spine" />
          <div className="nb-page-area">
            <div className="nb-title-row">
              <span className="nb-heart">♥</span>
              <span className="nb-script">Birthday Wishes</span>
              <span className="nb-heart">♥</span>
            </div>

            <AnimatePresence mode="wait">
              {!saved ? (
                <motion.div key="edit" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                  <textarea className="nb-textarea" value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Write your birthday wish here..." maxLength={600}
                  />
                  <div className="nb-char-count">{message.length}/600</div>
                </motion.div>
              ) : (
                <motion.div key="read" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                  <p className="nb-saved-text">{savedMsg}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="nb-footer">
          {["🌸","💐","🌺","💮","🌸","💐","🌺"].map((e,i) => <span key={i}>{e}</span>)}
        </div>
      </motion.div>

      <div className="nb-actions">
        <AnimatePresence mode="wait">
          {!saved ? (
            <motion.button key="save" className="nb-save-btn"
              onClick={save} disabled={!message.trim()}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
              whileHover={message.trim()?{ scale:1.04 }:{}} whileTap={message.trim()?{ scale:0.97 }:{}}
            >
              <span>Save Message</span><span>📝</span>
            </motion.button>
          ) : (
            <motion.div key="saved" className="saved-actions" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}
              initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            >
              <motion.div className="saved-badge"
                animate={{ scale:[1,1.03,1] }} transition={{ duration:2, repeat:Infinity }}
              >
                Written with love <span style={{ marginLeft:4 }}>💖</span>
              </motion.div>
              <button className="nb-edit-btn" onClick={edit}>Edit Message</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="nb-quote">"No matter how far apart we are, you'll always be my favourite person 💕"</p>
    </div>
  );
}
