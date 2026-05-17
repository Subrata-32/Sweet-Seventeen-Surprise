import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Notebook() {
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = () => {
    if (!message.trim()) return;
    setSavedMessage(message);
    setSaved(true);
  };

  const handleEdit = () => {
    setSaved(false);
  };

  return (
    <div className="notebook-section">
      <motion.h2
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Leave a Message
      </motion.h2>

      <motion.div
        className="notebook-wrapper"
        initial={{ rotateY: -15, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        <div className="notebook">
          <div className="notebook-spine" />
          <div className="notebook-pages">
            <div className="notebook-header">
              <div className="notebook-lines-top">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="nb-line" />
                ))}
              </div>
              <div className="notebook-title-area">
                <span className="nb-heart">♥</span>
                <h3 className="nb-title">Birthday Wishes</h3>
                <span className="nb-heart">♥</span>
              </div>
            </div>

            <div className="notebook-body">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="nb-ruled-line" />
              ))}

              <AnimatePresence mode="wait">
                {!saved ? (
                  <motion.div
                    key="editor"
                    className="nb-editor-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <textarea
                      className="nb-textarea"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your birthday wish here... From the heart"
                      maxLength={300}
                    />
                    <div className="nb-char-count">{message.length}/300</div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="saved"
                    className="nb-saved-overlay"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="nb-saved-text">{savedMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="notebook-footer">
              <div className="nb-footer-deco">
                {["🌸", "💐", "🌺", "💮", "🌸"].map((e, i) => (
                  <span key={i}>{e}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="notebook-ribbon" />
      </motion.div>

      <div className="notebook-actions">
        <AnimatePresence mode="wait">
          {!saved ? (
            <motion.button
              key="save"
              className="nb-save-btn"
              onClick={handleSave}
              disabled={!message.trim()}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              whileHover={message.trim() ? { scale: 1.05 } : {}}
              whileTap={message.trim() ? { scale: 0.97 } : {}}
            >
              <span>Save Message</span>
              <span>📝</span>
            </motion.button>
          ) : (
            <motion.div
              key="saved-actions"
              className="saved-actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="saved-badge"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Message saved with love
                <span className="saved-heart">💖</span>
              </motion.div>
              <motion.button
                className="nb-edit-btn"
                onClick={handleEdit}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Edit Message
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="notebook-quote"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        "May your 17th year be filled with laughter, love, and every flavor of ice cream you desire"
      </motion.div>
    </div>
  );
}
