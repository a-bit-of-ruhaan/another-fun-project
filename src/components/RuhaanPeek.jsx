import { motion } from "framer-motion";
import { AvatarPortrait } from "./Avatar.jsx";

export default function RuhaanPeek() {
  return (
    <motion.aside
      className="ruhaan-peek"
      initial={{ x: -145, opacity: 0, rotate: -5 }}
      animate={{ x: 0, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 145, damping: 17, delay: 0.3 }}
      aria-label="Ruhaan's birthday message"
    >
      <motion.div
        className="ruhaan-peek-avatar"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <AvatarPortrait name="Ruhaan" />
      </motion.div>
      <motion.p
        className="ruhaan-peek-bubble"
        initial={{ opacity: 0, scale: 0.7, y: 7 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.75 }}
      >
        May god increase your Height too
      </motion.p>
    </motion.aside>
  );
}
