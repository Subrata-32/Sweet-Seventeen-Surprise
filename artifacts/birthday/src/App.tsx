import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PasswordScreen from "./pages/PasswordScreen";
import VideoScreen from "./pages/VideoScreen";
import BirthdayMain from "./pages/BirthdayMain";

type Stage = "password" | "video" | "birthday";

function App() {
  const [stage, setStage] = useState<Stage>("password");

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        {stage === "password" && (
          <motion.div key="password" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <PasswordScreen onSuccess={() => setStage("video")} />
          </motion.div>
        )}
        {stage === "video" && (
          <motion.div key="video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <VideoScreen onMore={() => setStage("birthday")} />
          </motion.div>
        )}
        {stage === "birthday" && (
          <motion.div key="birthday" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <BirthdayMain />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
